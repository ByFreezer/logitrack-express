import zipfile, xml.etree.ElementTree as ET

z = zipfile.ZipFile(r'C:\Users\hecto\Downloads\ANEXO_Plantilla-proyecto alumnado_2026 (1).docx')
for name in ['word/document.xml', 'word/header1.xml', 'word/footer1.xml']:
    xml_data = z.read(name).decode('utf-8')
    if 'image' in xml_data or 'r:id' in xml_data:
        print(f"Found in {name}")
