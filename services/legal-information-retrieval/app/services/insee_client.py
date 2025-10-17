import httpx

from ..config import settings
from ..models.schemas import Address, CompanyInfo


class InseeApiError(Exception):
    """Custom exception for INSEE API errors."""

    pass


class InseeClient:
    """Client for interacting with INSEE Sirene API."""

    def __init__(self) -> None:
        self.base_url: str = settings.insee_api_url
        self.api_key: str = settings.insee_api_key

        # Check if API key is set
        if not self.api_key:
            raise InseeApiError(
                "INSEE API key not configured. Check .env file has INSEE_API_KEY set."
            )

    def _get_headers(self) -> dict[str, str]:
        """Get request headers with API key."""
        return {
            "X-INSEE-Api-Key-Integration": self.api_key,
            "Accept": "application/json",
        }

    async def get_company_by_siren(self, siren: str) -> CompanyInfo:
        """
        Retrieve company information by SIREN number.

        Args:
            siren: 9-digit SIREN number

        Returns:
            CompanyInfo object with company details

        Raises:
            InseeApiError: If API request fails
        """
        url = f"{self.base_url}/siren/{siren}"
        headers = self._get_headers()

        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(url, headers=headers, timeout=10.0)
                response.raise_for_status()
                try:
                    data = response.json()  # pyright: ignore[reportAny]
                except Exception as e:
                    raise InseeApiError(
                        f"Invalid JSON response from API. Status: {response.status_code}, ",
                        f"Body: {response.text[:500]}",
                    ) from e

                return self._parse_siren_response(data)

            except InseeApiError:
                raise
            except httpx.HTTPStatusError as e:
                if e.response.status_code == 404:
                    raise InseeApiError(f"Company with SIREN {siren} not found") from e
                raise InseeApiError(
                    f"INSEE API error: {e.response.status_code}. Response: {e.response.text[:500]}"
                ) from e
            except httpx.RequestError as e:
                raise InseeApiError(f"Request failed: {e!s}") from e
            except Exception as e:
                raise InseeApiError(f"Unexpected error during API call: {e!s}") from e

    async def get_company_by_siret(self, siret: str) -> CompanyInfo:
        """
        Retrieve company information by SIRET number.

        Args:
            siret: 14-digit SIRET number

        Returns:
            CompanyInfo object with company details

        Raises:
            InseeApiError: If API request fails
        """
        url = f"{self.base_url}/siret/{siret}"
        headers = self._get_headers()

        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(url, headers=headers, timeout=10.0)
                response.raise_for_status()

                try:
                    data = response.json()
                except Exception as e:
                    raise InseeApiError(
                        f"Invalid JSON response from API. Status: {response.status_code}, ",
                        f"Body: {response.text[:500]}",
                    ) from e

                return self._parse_siret_response(data)

            except InseeApiError:
                raise
            except httpx.HTTPStatusError as e:
                if e.response.status_code == 404:
                    raise InseeApiError(f"Establishment with SIRET {siret} not found") from e
                raise InseeApiError(
                    f"INSEE API error: {e.response.status_code}. Response: {e.response.text[:500]}"
                ) from e
            except httpx.RequestError as e:
                raise InseeApiError(f"Request failed: {e!s}") from e
            except Exception as e:
                raise InseeApiError(f"Unexpected error during API call: {e!s}") from e

    def _parse_siren_response(self, data: dict[str, str]) -> CompanyInfo:
        """Parse INSEE API response for SIREN lookup."""
        try:
            unit = data.get("uniteLegale", {})

            # Get the most recent period data (index 0)
            period = None
            if unit.get("periodesUniteLegale") and len(unit["periodesUniteLegale"]) > 0:
                period = unit["periodesUniteLegale"][0]

            # Parse address from headquarters
            address = None
            if period:
                # Note: Full address typically comes from SIRET endpoint
                address = Address(
                    street=None,
                    postal_code=None,
                    city=None,
                    country="France",
                )

            # Extract data from period object if available, otherwise fallback to root level
            naf_code = None
            status = "closed"
            activity_description = None

            if period:
                naf_code = period.get("activitePrincipaleUniteLegale")
                status = "active" if period.get("etatAdministratifUniteLegale") == "A" else "closed"
                # Activity label/description is in the nomenclature field if present
                activity_description = period.get("nomenclatureActivitePrincipaleUniteLegale")

            # Employee count is on the root uniteLegale object, not in periods
            employee_count = unit.get("trancheEffectifsUniteLegale")

            return CompanyInfo(
                siren=unit.get("siren", ""),
                siret=None,
                legal_name=unit.get("denominationUniteLegale", "")
                or unit.get("nomUniteLegale", ""),
                commercial_name=unit.get("denominationUsuelle1UniteLegale"),
                legal_form=unit.get("categorieJuridiqueUniteLegale"),
                address=address,
                creation_date=unit.get("dateCreationUniteLegale"),
                naf_code=naf_code,
                activity_description=activity_description,
                employee_count=employee_count,
                status=status,
            )

        except (KeyError, IndexError) as e:
            raise InseeApiError(f"Failed to parse API response: {e!s}") from e

    def _parse_siret_response(self, data: dict[str, str]) -> CompanyInfo:
        """Parse INSEE API response for SIRET lookup."""
        try:
            establishment = data.get("etablissement", {})
            unit = establishment.get("uniteLegale", {})
            address_data = establishment.get("adresseEtablissement", {})

            # Get the most recent period data for the establishment
            establishment_period = None
            if establishment.get("periodesEtablissement") and len(establishment["periodesEtablissement"]) > 0:
                establishment_period = establishment["periodesEtablissement"][0]

            # Get the most recent period data for the unit legale (for employee count)
            unit_period = None
            if unit.get("periodesUniteLegale") and len(unit["periodesUniteLegale"]) > 0:
                unit_period = unit["periodesUniteLegale"][0]

            # Parse address
            address = Address(
                street=self._build_street_address(address_data),
                postal_code=address_data.get("codePostalEtablissement"),
                city=address_data.get("libelleCommuneEtablissement"),
                country="France",
            )

            # Extract data from period objects if available
            naf_code = None
            status = "closed"
            activity_description = None

            if establishment_period:
                naf_code = establishment_period.get("activitePrincipaleEtablissement")
                status = "active" if establishment_period.get("etatAdministratifEtablissement") == "A" else "closed"
                # Activity label/description from nomenclature field if present
                activity_description = establishment_period.get("nomenclatureActivitePrincipaleEtablissement")

            # Employee count is on the root uniteLegale object, not in periods
            employee_count = unit.get("trancheEffectifsUniteLegale")

            return CompanyInfo(
                siren=establishment.get("siren", ""),
                siret=establishment.get("siret", ""),
                legal_name=unit.get("denominationUniteLegale", "")
                or unit.get("nomUniteLegale", ""),
                commercial_name=establishment.get("denominationUsuelleEtablissement")
                or unit.get("denominationUsuelle1UniteLegale"),
                legal_form=unit.get("categorieJuridiqueUniteLegale"),
                address=address,
                creation_date=establishment.get("dateCreationEtablissement"),
                naf_code=naf_code,
                activity_description=activity_description,
                employee_count=employee_count,
                status=status,
            )

        except (KeyError, IndexError) as e:
            raise InseeApiError(f"Failed to parse API response: {e!s}") from e

    def _build_street_address(self, address_data: dict) -> str | None:
        """Build street address from address components."""
        components = [
            address_data.get("numeroVoieEtablissement"),
            address_data.get("indiceRepetitionEtablissement"),
            address_data.get("typeVoieEtablissement"),
            address_data.get("libelleVoieEtablissement"),
        ]

        street = " ".join(filter(None, [str(c) for c in components if c]))
        return street if street else None
