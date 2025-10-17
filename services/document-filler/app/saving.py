import uuid
from io import BytesIO

from pypdf import PdfReader, PdfWriter

from app.clients.minio import get_minio_client


def fill_and_save_pdf(
    fields: dict[str, str],
) -> str:
    reader = PdfReader("/app/templates/form.pdf")
    writer = PdfWriter()

    writer.append(reader)
    writer.update_page_form_field_values(page=None, fields=fields, auto_regenerate=False)

    pdf_buffer = BytesIO()
    writer.write(pdf_buffer)
    pdf_buffer.seek(0)

    minio_client = get_minio_client()

    object_name = f"{uuid.uuid4()}.pdf"
    response = minio_client.put_object(
        bucket_name="generated",
        object_name=object_name,
        data=pdf_buffer,
        length=pdf_buffer.getbuffer().nbytes,
        content_type="application/pdf",
    )

    # Return the object path
    return f"generated/{response.object_name}"
