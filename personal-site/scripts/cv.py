"""Build Ethan Wu's editable academic resume. Requires python-docx.
Usage: python3 scripts/cv.py [directory]
Export the DOCX to a one-page PDF before updating the public site.
"""
import sys
from pathlib import Path
from docx import Document
from docx.shared import Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.opc.constants import RELATIONSHIP_TYPE as RT

def xml(tag, **attrs):
    element = OxmlElement('w:' + tag)
    for key, value in attrs.items():
        element.set(qn('w:' + key), str(value))
    return element

dest = Path(sys.argv[1] if len(sys.argv) > 1 else 'build')
dest.mkdir(exist_ok=True, parents=True)
doc = Document()
props = doc.core_properties
props.title = "Yichen (Ethan) Wu | Academic CV"
props.author = 'Yichen Wu'
props.subject = 'Electrical engineering, digital hardware and wearable robotics'
props.comments = ''
sec = doc.sections[0]
sec.page_width, sec.page_height = Pt(612), Pt(792)
sec.left_margin = sec.right_margin = Pt(40)
sec.top_margin = sec.bottom_margin = Pt(39)
for name in ('Normal', 'Title', 'Heading 1', 'List Bullet'):
    st = doc.styles[name]
    st.font.name = 'Times New Roman'
    st.font.size = Pt(11)
    st.font.color.rgb = RGBColor.from_string('000000')
    prop = st.element.get_or_add_pPr()
    for el in prop.xpath('w:pBdr'):
        prop.remove(el)
    rp = st.element.get_or_add_rPr()
    for el in rp.xpath('w:spacing'):
        rp.remove(el)
    for el in rp.xpath('w:rFonts'):
        for key in ('asciiTheme','hAnsiTheme','eastAsiaTheme','cstheme'):
            el.attrib.pop(qn('w:'+key),None)
    st.paragraph_format.space_before = Pt(0)
    st.paragraph_format.space_after = Pt(0)
    st.paragraph_format.line_spacing = Pt(13.7)
# Native bullets with a short hanging indent, so new lines stay aligned in Word.
numbering = doc.part.numbering_part.element
ab = xml('abstractNum',abstractNumId='21')
level=xml('lvl',ilvl=0)
level.extend([xml('start',val=1),xml('numFmt',val='bullet'),xml('lvlText',val='•'),xml('lvlJc',val='left')])
pp=xml('pPr')
tabs=xml('tabs')
tabs.append(xml('tab',val='num',pos='340'))
pp.extend([tabs,xml('ind',left='340',hanging='320')])
rp=xml('rPr')
rp.append(xml('rFonts',ascii='Times New Roman',hAnsi='Times New Roman'))
level.extend([pp,rp])
ab.append(level)
numbering.insert(0,ab)
n=xml('num',numId=21)
n.append(xml('abstractNumId',val=21))
numbering.append(n)

def paragraph(style='Normal',before=0,after=0,line=13.7):
    p=doc.add_paragraph(style=style)
    fmt=p.paragraph_format
    fmt.space_before,fmt.space_after=Pt(before),Pt(after)
    fmt.line_spacing=Pt(line)
    fmt.widow_control=True
    return p

def add(p,s,b=False,i=False,under=False,size=11,href=None):
    run=p.add_run(s)
    run.bold,run.italic,run.underline=b,i,under
    run.font.size=Pt(size)
    run.font.color.rgb=RGBColor(0,0,0)
    run.font.name='Times New Roman'
    if href:
        link=OxmlElement('w:hyperlink')
        link.set(qn('r:id'),p.part.relate_to(href,RT.HYPERLINK,is_external=True))
        link.append(run._r)
        p._p.append(link)

def heading(s):
    p=paragraph('Heading 1',before=11,after=5,line=14)
    add(p,s.upper(),b=True,under=True,size=11.5)

def entry(name,date,detail='',href=None,before=0):
    p=paragraph(before=before,line=14)
    p.paragraph_format.tab_stops.add_tab_stop(Pt(531),WD_TAB_ALIGNMENT.RIGHT)
    p.paragraph_format.keep_with_next=True
    add(p,name,b=True,href=href)
    if detail:
        add(p,'  |  ')
        add(p,detail,i=True)
    add(p,'\t'+date,i=True)

def bullet(s):
    p=paragraph('List Bullet',before=1.5)
    num=p._p.get_or_add_pPr().get_or_add_numPr()
    num.get_or_add_ilvl().val=0
    num.get_or_add_numId().val=21
    p.paragraph_format.left_indent=Pt(17)
    p.paragraph_format.first_line_indent=Pt(-16)
    add(p,s)

def publication(authors,title,venue,link):
    p=paragraph(before=4,line=13.5)
    p.paragraph_format.left_indent=Pt(14)
    p.paragraph_format.first_line_indent=Pt(-14)
    a,b=authors.split('Y. Wu')
    if a: add(p,a,size=11)
    add(p,'Y. Wu',b=True,size=11)
    add(p,b+' ',size=11)
    add(p,title+'.',href=link,size=11)
    add(p,' '+venue,i=True,size=11)

gh='https://github.com/ethan527w'
p=paragraph('Title',line=23,after=2)
p.alignment=WD_ALIGN_PARAGRAPH.CENTER
add(p,'Yichen (Ethan) Wu',size=18,b=True)
p=paragraph(line=14)
p.alignment=WD_ALIGN_PARAGRAPH.CENTER
for j,(name,url) in enumerate([('yw10244@nyu.edu','mailto:yw10244@nyu.edu'),('ethan527w.github.io','https://ethan527w.github.io/'),('github.com/ethan527w',gh)]):
    if j: add(p,'   •   ')
    add(p,name,href=url,under=True)

heading('Education')
entry('New York University, Tandon School of Engineering  |  Brooklyn, NY','Expected May 2030')
add(paragraph(),'B.S. in Electrical Engineering, entering January 2027',i=True)
entry('The Storm King School  |  Cornwall-on-Hudson, NY','June 2026',before=3)
add(paragraph(),'High School Diploma, Cum Laude',i=True)
p=paragraph()
add(p,'Honors: ',b=True)
add(p,'Rensselaer Medal (2025–26), British Physics Olympiad Gold Award (2024)')

heading('Skills & Technical Tools')
p=paragraph()
add(p,'Languages: ',b=True)
add(p,'SystemVerilog, Verilog, C++17, Python, MATLAB, Wolfram Language (Mathematica)')
p=paragraph()
add(p,'Hardware & tools: ',b=True)
add(p,'AMD Vivado, Integrated Logic Analyzer (ILA), AXI4-Stream, Verilator, cocotb, Git')

heading('Research Experience')
entry('Freezing of Gait in Parkinson’s Disease','2025–2026','Wearable robotics',gh+'/FOG_Algorithm_Comparison_LOSOCV')
bullet('Compared eight models on inertial data from 16 participants. Used four seconds of motion data to predict whether a gait freeze would occur in the next two seconds.')
bullet('Held out one participant at a time to test generalization. CNN(64) matched the deeper CNN(128) on mean F1 (0.8415) and achieved higher mean recall (91.6% vs. 89.2%).')
bullet('Wrote the Python code, ran the experiments, produced the figures and co-authored the ASME paper.')
entry('Case Western Reserve University','2025–2026','Chiel Lab',before=6)
bullet('Refined simulation and analysis code for modeling compound action potentials in the Aplysia nervous system.')
entry('Tsinghua University','Jun–Sep 2024','State Key Laboratory of Low-Dimensional Quantum Physics',before=6)
bullet('Compared MATLAB and Mathematica simulations of edge-burst dynamics with theoretical predictions.')

heading('Publications & Research Outputs')
publication('Y. Wu, J. Chen and H. Su.', 'Efficiency Over Complexity: Optimal Neural Architectures for Near-Term Forecasting of Parkinsonian Freezing of Gait', 'ASME Design of Medical Devices Conference, 2026. Conference paper.', 'https://doi.org/10.1115/DMD2026-1095')
publication('J. Chen, Y. Wu, J. Zhou and H. Su.', 'Soft Exosuit with Freezing-of-Gait Detection for Haptic Cueing in Parkinson’s Disease', 'Northeast Robotics Colloquium, 2025. Conference abstract.', 'https://haosu-robotics.github.io/PDFs/2025_NORTHEAST_ROBOTICS_COLLOQUIUM_Soft_Exosuit_with_Freezing_of_Gait_Detection_for_Haptic_Cueing_in_Parkinsons_Disease.pdf')
publication('Y. Wu.', 'Report of Algorithm in FOG Detection and Prediction', 'Figshare, 2025. Research report.', 'https://doi.org/10.6084/m9.figshare.29819165')
publication('Y. Wu.', 'Types of Exoskeletons, Exoskeleton AI Algorithms, and Integration of the Two: Advances From 2020 to 2024', 'SSRN, 2025. Review preprint.', 'https://doi.org/10.2139/ssrn.5012000')

heading('Selected Engineering Projects')
entry('TickFlow, FPGA Market Data Pipeline','Fall 2026','SystemVerilog, C++17, Vivado',gh+'/TickFlow-v2')
bullet('Built an FPGA pipeline that parses Ethernet frames and decodes seven Nasdaq ITCH message types. Verified a single-symbol order book for up to 128 active orders against an independent C++ model.')
bullet('Measured 235 cycles (4.70 µs at 50 MHz) from first accepted byte to first quote on an Artix-7 FPGA. The test used one on-chip 100-byte Add Order frame and an empty book, excluding the physical network interface.')
bullet('Replayed nine frames with sequence 8 missing. The FPGA stopped quoting after five updates. Repeating the test after reset reproduced all 4,096 samples of the original trace.')
entry('TAXI, 10G Ethernet MAC Verification','Nov. 2026','cocotb, Verilator, pull request #50','https://github.com/fpganinja/taxi/pull/50',before=6)
bullet('Identified a gap in nine passing tests by forcing the receiver to flag valid frames as bad. Submitted a cocotb check that detected the fault in both receive tests. All nine tests passed with the original RTL.')
doc.save(dest/'Ethan_Wu_Academic_CV.docx')
