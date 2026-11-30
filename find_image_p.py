import docx

doc = docx.Document(r'C:\Users\hecto\Downloads\ANEXO_Plantilla-proyecto alumnado_2026 (1).docx')
for i, p in enumerate(doc.paragraphs):
    if 'graphic' in p._p.xml or 'drawing' in p._p.xml:
        print(f"Paragraph {i} has image / drawing!")
