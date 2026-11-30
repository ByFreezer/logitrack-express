import docx

doc = docx.Document()
p1 = doc.add_paragraph("Paragraph before table")
p2 = doc.add_paragraph("Paragraph after table")

tbl = doc.add_table(rows=2, cols=2)
p1._p.addnext(tbl._tbl)

print("Paragraphs:", len(doc.paragraphs), "Tables:", len(doc.tables))
