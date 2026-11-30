import docx

doc = docx.Document(r'C:\Users\hecto\Downloads\ANEXO_Plantilla-proyecto alumnado_2026 (1).docx')
print("Sections count:", len(doc.sections))
for i, s in enumerate(doc.sections):
    print(f"Section {i}: start_type={s.start_type}, orientation={s.orientation}, page_w={s.page_width}, page_h={s.page_height}")

for i, p in enumerate(doc.paragraphs):
    for r in p.runs:
        if 'lastRenderedPageBreak' in r._r.xml or 'w:br' in r._r.xml:
            print(f"P{i} has break: {r._r.xml[:100]}")
