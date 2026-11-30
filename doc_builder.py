import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
import os

TEMPLATE_PATH = r'C:\Users\hecto\Downloads\ANEXO_Plantilla-proyecto alumnado_2026 (1).docx'
OUTPUT_DOCX_PATH = r'C:\Users\hecto\logitrack-express\DI_P1_GarciaHector.docx'
OUTPUT_DOCX_ALT = r'C:\Users\hecto\logitrack-express\DI_P1_ApellidoNombre.docx'
EVIDENCE_DIR = r'C:\Users\hecto\logitrack-express\evidence'

doc = docx.Document(TEMPLATE_PATH)

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def get_xml_elem(obj):
    if hasattr(obj, '_p'):
        return obj._p
    elif hasattr(obj, '_tbl'):
        return obj._tbl
    return obj

class DocumentBuilder:
    def __init__(self, doc):
        self.doc = doc
        # Mapeamos párrafos existentes por texto normalizado
        self.para_map = {}
        for p in doc.paragraphs:
            txt = p.text.strip()
            if txt:
                self.para_map[txt] = p

    def get_para(self, text_key):
        return self.para_map.get(text_key)

    def insert_p_after(self, target_p, text="", bold_prefix=None, style='Normal', space_after=6, italic=False):
        new_p = self.doc.add_paragraph()
        new_p.paragraph_format.space_after = Pt(space_after)
        new_p.paragraph_format.line_spacing = 1.15
        
        if bold_prefix:
            r_pre = new_p.add_run(bold_prefix)
            r_pre.bold = True
            r_pre.font.name = 'Calibri'
            r_pre.font.size = Pt(11)
            r_pre.font.color.rgb = RGBColor(15, 23, 42)

        if text:
            r_txt = new_p.add_run(text)
            r_txt.italic = italic
            r_txt.font.name = 'Calibri'
            r_txt.font.size = Pt(11)
            r_txt.font.color.rgb = RGBColor(51, 65, 85)

        get_xml_elem(target_p).addnext(new_p._p)
        return new_p

    def insert_heading_after(self, target_p, text, level=2):
        new_p = self.doc.add_paragraph()
        new_p.paragraph_format.space_before = Pt(12)
        new_p.paragraph_format.space_after = Pt(4)
        run = new_p.add_run(text)
        run.bold = True
        run.font.name = 'Calibri'
        if level == 2:
            run.font.size = Pt(13)
            run.font.color.rgb = RGBColor(2, 132, 199) # #0284c7
        else:
            run.font.size = Pt(11.5)
            run.font.color.rgb = RGBColor(30, 41, 59)
        get_xml_elem(target_p).addnext(new_p._p)
        return new_p

    def insert_code_after(self, target_p, code_text):
        tbl = self.doc.add_table(rows=1, cols=1)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        cell = tbl.cell(0, 0)
        cell.width = Inches(6.2)
        set_cell_background(cell, "0F172A")
        set_cell_margins(cell, top=140, bottom=140, left=180, right=180)
        
        cp = cell.paragraphs[0]
        cp.paragraph_format.space_after = Pt(0)
        cp.paragraph_format.line_spacing = 1.05
        r = cp.add_run(code_text.strip())
        r.font.name = 'Consolas'
        r.font.size = Pt(8.5)
        r.font.color.rgb = RGBColor(241, 245, 249)
        
        get_xml_elem(target_p).addnext(tbl._tbl)
        return tbl

    def insert_image_after(self, target_p, img_path, caption, width=Inches(4.8)):
        if not os.path.exists(img_path):
            return target_p
            
        p_img = self.doc.add_paragraph()
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img.paragraph_format.space_before = Pt(8)
        p_img.paragraph_format.space_after = Pt(2)
        run_img = p_img.add_run()
        run_img.add_picture(img_path, width=width)
        
        p_cap = self.doc.add_paragraph()
        p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_cap.paragraph_format.space_after = Pt(10)
        r_cap = p_cap.add_run(caption)
        r_cap.italic = True
        r_cap.font.name = 'Calibri'
        r_cap.font.size = Pt(9)
        r_cap.font.color.rgb = RGBColor(100, 116, 139)
        
        target_elem = get_xml_elem(target_p)
        target_elem.addnext(p_cap._p)
        target_elem.addnext(p_img._p)
        return p_cap

    def insert_table_after(self, target_p, headers, rows_data, col_widths=None):
        tbl = self.doc.add_table(rows=len(rows_data) + 1, cols=len(headers))
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        
        # Cabecera
        for col_idx, header in enumerate(headers):
            cell = tbl.cell(0, col_idx)
            set_cell_background(cell, "F1F5F9")
            set_cell_margins(cell, top=100, bottom=100, left=120, right=120)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(header)
            r.bold = True
            r.font.name = 'Calibri'
            r.font.size = Pt(9.5)
            r.font.color.rgb = RGBColor(15, 23, 42)
            if col_widths and col_idx < len(col_widths):
                cell.width = col_widths[col_idx]

        # Filas
        for row_idx, row_values in enumerate(rows_data):
            bg = "F8FAFC" if row_idx % 2 == 1 else "FFFFFF"
            for col_idx, val in enumerate(row_values):
                cell = tbl.cell(row_idx + 1, col_idx)
                set_cell_background(cell, bg)
                set_cell_margins(cell, top=80, bottom=80, left=120, right=120)
                p = cell.paragraphs[0]
                p.paragraph_format.space_after = Pt(0)
                r = p.add_run(val)
                r.font.name = 'Calibri'
                r.font.size = Pt(9)
                r.font.color.rgb = RGBColor(30, 41, 59)
                if col_widths and col_idx < len(col_widths):
                    cell.width = col_widths[col_idx]

        get_xml_elem(target_p).addnext(tbl._tbl)
        return tbl

print("DocumentBuilder ready.")
