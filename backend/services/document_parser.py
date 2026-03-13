import io
from pypdf import PdfReader
import openpyxl

class DocumentParser:
    """
    Utility class for extracting raw text from uploaded files (PDF, Excel).
    """

    @staticmethod
    def parse_file(file_content: bytes, filename: str) -> str:
        """
        Takes raw file bytes and a filename, determines the type, 
        and returns extracted text.
        """
        ext = filename.split('.')[-1].lower() if '.' in filename else ''
        
        try:
            if ext == 'pdf':
                return DocumentParser._parse_pdf(file_content)
            elif ext in ['xlsx', 'xls']:
                return DocumentParser._parse_excel(file_content)
            elif ext in ['txt', 'md', 'csv']:
                return file_content.decode('utf-8', errors='ignore')
            else:
                raise ValueError(f"Unsupported file extension: {ext}")
        except Exception as e:
            raise ValueError(f"Failed to parse file {filename}: {str(e)}")

    @staticmethod
    def _parse_pdf(file_content: bytes) -> str:
        reader = PdfReader(io.BytesIO(file_content))
        text_blocks = []
        for page in reader.pages:
            text = page.extract_text()
            if text:
                text_blocks.append(text)
        return "\n".join(text_blocks)

    @staticmethod
    def _parse_excel(file_content: bytes) -> str:
        wb = openpyxl.load_workbook(io.BytesIO(file_content), data_only=True)
        text_blocks = []
        for sheet in wb.worksheets:
            text_blocks.append(f"--- Sheet: {sheet.title} ---")
            for row in sheet.iter_rows(values_only=True):
                # Filter out None values and convert to strings
                row_data = [str(cell) for cell in row if cell is not None]
                if row_data:
                    text_blocks.append(" | ".join(row_data))
        return "\n".join(text_blocks)
