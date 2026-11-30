import docx

doc = docx.Document()
p1 = doc.add_paragraph("First paragraph")
p2 = doc.add_paragraph("Third paragraph")

# Insert second between p1 and p2
p_new = doc.add_paragraph("Second paragraph")
p1._p.addnext(p_new._p)

print([p.text for p in doc.paragraphs])
