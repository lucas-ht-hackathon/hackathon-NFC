from __future__ import annotations

import csv
import hashlib
import io

import pdfplumber
from pypdf import PdfReader


def extract_pdf_text(pdf_bytes: bytes) -> str:
    text_parts = []

    # Extract regular text content with pdfplumber (includes text in tables/cells)
    with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
        for page_num, page in enumerate(pdf.pages, 1):
            # Extract text
            page_text = page.extract_text()
            if page_text:
                text_parts.append(f"=== PAGE {page_num} ===\n{page_text}")

            # Also extract tables separately (important for form-like structures)
            tables = page.extract_tables()
            if tables:
                text_parts.append(f"\n=== PAGE {page_num} TABLES ===")
                for table_num, table in enumerate(tables, 1):
                    text_parts.append(f"\nTable {table_num}:")
                    for row in table:
                        # Filter out None values and join
                        row_text = " | ".join([str(cell) if cell else "" for cell in row])
                        if row_text.strip():
                            text_parts.append(row_text)

    # Extract form field values (important for filled PDF forms!)
    try:
        reader = PdfReader(io.BytesIO(pdf_bytes))
        form_fields = reader.get_form_text_fields()
        if form_fields:
            text_parts.append("\n=== FORM FIELD VALUES ===")
            for field_name, field_value in form_fields.items():
                if field_value:
                    text_parts.append(f"{field_name}: {field_value}")
    except Exception:
        # If form extraction fails, continue with text-only extraction
        pass

    return "\n\n".join(text_parts)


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
