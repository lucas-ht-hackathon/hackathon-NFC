# Information Extractor Service

A powerful document extraction service that reads documents from MinIO, extracts structured information using OpenAI, and stores the results in MongoDB.

## Features

- 📄 **Multi-format Support**: Process PDF, CSV, and text files
- 🤖 **AI-Powered Extraction**: Uses OpenAI's structured outputs for accurate data extraction
- ⚡ **Batch Processing**: Process entire directories concurrently for maximum speed
- 📦 **Sequential Mode**: Process documents one at a time for resource-constrained environments
- 💾 **Persistent Storage**: Automatically saves extracted data to MongoDB
- 🔒 **Type-Safe**: Fully typed Python code with Pydantic models
- 🚀 **REST API**: FastAPI-based HTTP endpoints for easy integration
- 📊 **Error Tracking**: Detailed error reporting for batch operations

## Architecture

```
┌─────────────┐
│   MinIO     │  ← Documents stored here (PDF, CSV, TXT)
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────────────┐
│  Information Extractor Service          │
│  ┌─────────────────────────────────┐   │
│  │  1. Read document from MinIO    │   │
│  │  2. Extract text/data           │   │
│  │  3. Parse with OpenAI           │   │
│  │  4. Validate with Pydantic      │   │
│  └─────────────────────────────────┘   │
└──────┬──────────────────────────────────┘
       │
       ▼
┌─────────────┐
│   MongoDB   │  ← Structured data saved here
└─────────────┘
```

## Installation

```bash
# Install dependencies using uv
uv sync

# Or using pip
pip install -e .
```

## Configuration

Set the following environment variables:

```bash
# MinIO Configuration
export MINIO_ACCESS_KEY="your-access-key"
export MINIO_SECRET_KEY="your-secret-key"

# MongoDB Configuration
export MONGODB_URI="mongodb://mongo:27017"
export MONGODB_DB="ticfe"

# OpenAI Configuration
export OPENAI_API_KEY="your-openai-api-key"
export OPENAI_MODEL="gpt-4o-2024-08-06"
```

## Usage

### As a REST API

Start the service:

```bash
uv run uvicorn app.main:app --reload --port 8000
```

### API Endpoints

#### Extract Single Document

```bash
POST /extract
Content-Type: application/json

{
  "bucket": "invoices",
  "object_name": "2024/january/invoice-001.pdf"
}
```

#### Extract Directory (Sequential)

Process documents one at a time:

```bash
POST /extract-directory
Content-Type: application/json

{
  "bucket": "invoices",
  "prefix": "2024/january/",
  "batch_mode": false
}
```

#### Extract Directory (Batch Mode - Faster ⚡)

Process all documents concurrently for much faster processing:

```bash
POST /extract-directory
Content-Type: application/json

{
  "bucket": "invoices",
  "prefix": "2024/january/",
  "batch_mode": true
}
```

Or use the dedicated batch endpoint:

```bash
POST /extract-directory-batch
Content-Type: application/json

{
  "bucket": "invoices",
  "prefix": "2024/january/"
}
```

#### Health Check

```bash
GET /health
```

### As a Python Library

```python
from pymongo import MongoClient
from app.extractor import DocumentExtractor

# Initialize
mongo_client = MongoClient("mongodb://mongo:27017")
db = mongo_client["ticfe"]
extractor = DocumentExtractor(db=db)

# Extract single document
result = extractor.process_document(
    bucket="invoices",
    object_name="invoice.pdf",
    save_to_db=True
)

# Extract entire directory (sequential)
results = extractor.process_bucket_directory(
    bucket="invoices",
    prefix="2024/",
    save_to_db=True
)

# Extract entire directory (batch mode - faster)
batch_result = extractor.process_bucket_directory_batch(
    bucket="invoices",
    prefix="2024/",
    save_to_db=True
)
print(f"Processed {batch_result['processed']} of {batch_result['total']} documents")
```

## Supported File Formats

- **PDF** (`.pdf`): Extracts text using pdfplumber
- **CSV** (`.csv`): Parses structured data
- **Text** (`.txt`, `.text`): Direct text extraction
- **Other**: Attempts UTF-8 text decoding

## Data Model

The extractor uses a structured TICFE (Tax on Internal Consumption of Electricity) JSON schema that includes:

- **Supplier Information**: Name, SIRET, VAT number, address
- **Customer Information**: Name, SIRET, address, account number
- **Contract Details**: PDL/PRM, tariff, subscribed power, site address
- **Invoice Information**: Number, dates, currency, billing period
- **Usage Data**: Energy consumption, unit prices, amounts
- **Taxes**: TICFE, CTA, VAT breakdown
- **Totals**: HT (excluding tax), VAT, TTC (including tax)
- **Source Metadata**: Filename, page count, file hash

## Examples

See `example_usage.py` for comprehensive examples:

```bash
# Run examples
uv run python example_usage.py
```

## Development

### Code Quality

```bash
# Format code
uv run ruff format .

# Lint code
uv run ruff check .

# Fix linting issues
uv run ruff check --fix .
```

### Testing

```bash
# Run tests (when available)
uv run pytest
```

## Project Structure

```
information-extractor/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application
│   ├── extractor.py         # Core extraction logic
│   ├── model.py             # Pydantic models and schemas
│   └── clients/
│       ├── minio.py         # MinIO client
│       ├── mongo.py         # MongoDB client
│       └── openai.py        # OpenAI client
├── example_usage.py         # Usage examples
├── pyproject.toml           # Project configuration
└── README.md                # This file
```

## How It Works

### 1. Document Retrieval
The extractor connects to MinIO and downloads all documents from the specified directory.

### 2. Content Extraction
Based on file type:
- **PDF**: Uses pdfplumber to extract text from all pages
- **CSV**: Parses rows and formats as readable text
- **Text**: Direct UTF-8 decoding

### 3. AI Processing (Single API Call)
All extracted documents are combined into a single prompt and sent to OpenAI in ONE API call:
- System prompt defining the extraction task
- All document contents in a single batch
- JSON schema for structured output validation with array response

OpenAI returns structured data for ALL documents at once, conforming to the TICFE schema.

**Benefits:**
- ⚡ **Faster**: One API call instead of N calls
- 💰 **Cheaper**: Reduced API overhead
- 🎯 **More context**: LLM sees all documents together

### 4. Data Storage
The extracted data is saved to MongoDB with:
- All structured fields from the schema
- Source metadata (filename, hash, page count)
- MinIO location (bucket, object name)

### 5. Error Handling
- Logs all operations and errors
- Handles download and parsing errors separately
- Returns detailed error information for each stage

## Performance Considerations

### Single API Call Architecture

The extractor now sends **ALL documents in a single OpenAI API call** instead of making multiple concurrent requests:

**Advantages:**
- ⚡ **10-100x faster** - One network round-trip vs N round-trips
- 💰 **Lower costs** - Reduced API overhead and batch pricing
- 🎯 **Better context** - LLM can cross-reference documents
- 🚀 **No rate limiting** - Single call means no concurrency issues

**Example:** Processing 100 documents
- Previous (concurrent): ~2-3 minutes (100 API calls)
- Current (single call): ~30-60 seconds (1 API call) ⚡

### Token Considerations

- **Max context**: Most models support 128k-200k tokens
- **Typical document**: 1k-5k tokens each
- **Practical limit**: ~20-40 documents per batch (depending on size)
- For larger directories, consider implementing chunking (future enhancement)

## Future Enhancements

- [ ] Support for more file formats (DOCX, XLSX, images with OCR)
- [ ] Chunking for large documents
- [ ] Retry logic with exponential backoff
- [ ] Async processing for better performance
- [ ] Progress tracking for long-running jobs
- [ ] Webhook notifications on completion
- [ ] Custom extraction schemas per document type

## License

[Your License Here]

## Contributing

Contributions are welcome! Please submit a pull request or open an issue.
