#!/usr/bin/env python3
"""Generate model-code tags from Shopify SKUs.

SKUs look like  AT1CT-IM1P-HT2L-LT922GD  : three internal segments, then the
model code the customer sees on the box / at other shops (LT922GD).
Shopify search does not find the bare code inside the prefixed SKU, so each
product gets the code (and its short forms) as tags.

Usage:  python3 generate_code_tags.py products_export.csv > tags_to_add.csv
Input:  the standard Shopify product export (columns Handle, Variant SKU, Status).
Output: Handle, tags to ADD (existing tags are kept; this only adds).
"""
import csv, re, sys

PREFIX = re.compile(r'^[A-Z0-9]{4,5}-[A-Z0-9]{4}-[A-Z0-9]{4}-', re.I)
COLOR = re.compile(r'(WH|BK|GD|CH|GR|MC|BL|RGB|LCH|PBK|R|P|T|B)$')

def tags_for(sku: str) -> list[str]:
    code = PREFIX.sub('', sku.strip()).upper()
    if not code or code == sku.strip().upper():
        return []
    out = [code]
    flat = re.sub(r'[/+\-]', '', code)
    if flat != code:
        out += [flat, code.replace('/', '-')]
    head = re.split(r'[/+]', code)[0]          # LL648/300R -> LL648
    out.append(head)
    m = re.match(r'^([A-Z]+\d+)', head)         # LT735BK -> LT735, LT5005WH -> LT5005
    if m:
        out.append(m.group(1))
    elif COLOR.search(head):
        out.append(COLOR.sub('', head))
    seen, res = set(), []
    for t in out:
        if t and t not in seen:
            seen.add(t); res.append(t)
    return res

def main(path):
    tags = {}
    with open(path, newline='', encoding='utf-8') as f:
        for row in csv.DictReader(f):
            h = row.get('Handle'); sku = row.get('Variant SKU') or ''
            if not h or not sku:
                continue
            tags.setdefault(h, [])
            for t in tags_for(sku):
                if t not in tags[h]:
                    tags[h].append(t)
    w = csv.writer(sys.stdout)
    w.writerow(['Handle', 'Tags to add'])
    for h, t in tags.items():
        if t:
            w.writerow([h, ', '.join(t)])

if __name__ == '__main__':
    main(sys.argv[1])
