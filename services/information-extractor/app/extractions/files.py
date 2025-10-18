from __future__ import annotations

import csv
import hashlib
import io

import pdfplumber


def extract_pdf_text(pdf_bytes: bytes) -> str:
    text_parts = []
    form_data_parts = []

    with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
        # Extract text from each page
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text_parts.append(page_text)

        # Extract form fields if present
        try:
            for page_num, page in enumerate(pdf.pages, 1):
                if hasattr(page, "annots") and page.annots:
                    form_fields = {}
                    for annot in page.annots:
                        if annot.get("object_type") == "annot":
                            field_name = annot.get("data", {}).get("T")
                            field_value = annot.get("data", {}).get("V")

                            if field_name:
                                # Decode bytes to string if necessary
                                if isinstance(field_name, bytes):
                                    field_name = field_name.decode("utf-8", errors="ignore")
                                if isinstance(field_value, bytes):
                                    field_value = field_value.decode("utf-8", errors="ignore")

                                if field_value:
                                    form_fields[field_name] = field_value

                    if form_fields:
                        form_data_parts.append(f"\n=== PDF Form Fields (Page {page_num}) ===")
                        for field_name, field_value in form_fields.items():
                            form_data_parts.append(f"{field_name}: {field_value}")
        except Exception as e:
            # If form extraction fails, log but don't break text extraction
            form_data_parts.append(f"\n[Note: Could not extract form fields: {e}]")

    # Combine text and form data
    result = "\n\n".join(text_parts)
    if form_data_parts:
        result += "\n\n" + "\n".join(form_data_parts)

    return result


def extract_csv_text(csv_bytes: bytes) -> str:
    text_content = csv_bytes.decode("utf-8")
    csv_reader = csv.DictReader(io.StringIO(text_content))
    rows = list(csv_reader)

    if not rows:
        return text_content

    result = []
    result.append(f"CSV with {len(rows)} rows")
    result.append("Columns: " + ", ".join(rows[0].keys()))
    result.append("\nData:")
    for i, row in enumerate(rows[:100], 1):
        result.append(f"Row {i}: {row}")

    if len(rows) > 100:
        result.append(f"\n... ({len(rows) - 100} more rows)")

    return "\n".join(result)


def extract_text_content(file_bytes: bytes, file_extension: str) -> str:
    file_extension = file_extension.lower()

    if file_extension in [".pdf"]:
        return extract_pdf_text(file_bytes)
    if file_extension in [".csv"]:
        return extract_csv_text(file_bytes)
    if file_extension in [".txt", ".text"]:
        return file_bytes.decode("utf-8")

    try:
        return file_bytes.decode("utf-8")
    except UnicodeDecodeError as e:
        raise ValueError(f"Unsupported file type: {file_extension}") from e


def compute_file_hash(file_bytes: bytes) -> str:
    return hashlib.sha256(file_bytes).hexdigest()
