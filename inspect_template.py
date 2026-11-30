import docx

doc = docx.Document(r'C:\Users\hecto\Downloads\ANEXO_Plantilla-proyecto alumnado_2026 (1).docx')
print(f"Total paragraphs: {len(doc.paragraphs)}")
for i, p in enumerate(doc.paragraphs):
    print(f"P{i:02d}: {repr(p.text)}")
