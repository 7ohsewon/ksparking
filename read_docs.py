import pandas as pd
import zipfile
import xml.etree.ElementTree as ET
import os

print("--- EXCEL DATA ---")
try:
    df = pd.read_excel('광신대주차관리시스템_DB.xlsx', header=None, sheet_name='Sheet1')
    print(df.head(20).to_string())
except Exception as e:
    print("Excel error:", e)

print("\n--- HWPX DATA ---")
try:
    with zipfile.ZipFile('광신대학교 주차권_홈페이지 안내.hwpx', 'r') as z:
        with open('hwpx_content.txt', 'w', encoding='utf-8') as f:
            for filename in z.namelist():
                if filename.startswith('Contents/section') and filename.endswith('.xml'):
                    xml_content = z.read(filename)
                    root = ET.fromstring(xml_content)
                    texts = [elem.text for elem in root.iter() if elem.text and elem.text.strip()]
                    f.write(" ".join(texts) + "\n")
            print("HWPX extracted to hwpx_content.txt")
except Exception as e:
    print("HWPX error:", e)
