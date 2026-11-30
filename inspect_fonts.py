import docx

doc = docx.Document(r'C:\Users\hecto\Downloads\ANEXO_Plantilla-proyecto alumnado_2026 (1).docx')
for i, p in enumerate(doc.paragraphs):
    if p.text.strip():
        r_desc = []
        for r in p.runs:
            fn = r.font.name or "def"
            sz = r.font.size.pt if r.font.size else "def"
            b = "B" if r.bold else ""
            r_desc.append(f"{fn}/{sz}pt/{b}: '{r.text}'")
        print(f"P{i:02d}: " + " | ".join(r_desc))
