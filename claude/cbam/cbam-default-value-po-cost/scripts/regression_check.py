# Independent regression check of cbam-default-value-po-cost rules (route A). Snapshot values = cross-check only.
# Part of cbam-default-value-po-cost v3.2 — regression check (see SKILL.md "Test runs"). Run: python3 -I regression_check.py <PI.xlsx> [...]
import sys,openpyxl,json,collections
SNAP={'73181290':(2.35,1.364),'73181499':(2.35,1.364)}   # VN total default, BMg Col.B (skill snapshot)
MARK={2026:.10,2027:.20,2028:.30}; FACT={2026:.975,2027:.95,2028:.90}; CSCF=1.0
PLAN=82.32; QP={1:75.36,2:75.28,3:82.32}
def cn(d):
    u=d.upper()
    if 'GIPS' in u: return '73181499'
    if 'VIJAK' in u: return '73181290'
    return None
out={}
for f in sys.argv[1:]:
    ws=openpyxl.load_workbook(f,data_only=True)['ProformaInvoice']
    lines=[];flags=collections.Counter();nocn=[]
    for r in range(14,ws.max_row+1):
        if str(ws[f'B{r}'].value or '').strip().startswith('Total'): break
        ref=ws[f'B{r}'].value; q=ws[f'V{r}'].value; nw=ws[f'K{r}'].value
        if not ref or not q: continue
        d=str(ws[f'D{r}'].value); c=cn(d); gw=ws[f'AB{r}'].value or 0
        price=ws[f'X{r}'].value or ws[f'W{r}'].value; etd=ws[f'AA{r}'].value
        t=nw*q/1000
        if nw*q>gw+1e-6: flags['NWxQ>GW']+=1
        if c is None: nocn.append(d); continue
        lines.append(dict(r=r,ref=ref,d=d,cn=c,q=q,t=t,usd=price,etd=etd.date().isoformat() if etd else None))
    def cost(year,price):
        dv,bmg=SNAP['73181290']; return (dv*(1+MARK[year])-FACT[year]*CSCF*bmg)*price
    T=sum(l['t'] for l in lines); etds=sorted({l['etd'] for l in lines})
    y=2026; m=int(etds[0][5:7]); q=(m-1)//3+1; p=QP.get(q,PLAN); est=q not in QP
    per_t=cost(2026,p)
    fob=sum(l['q']*l['usd'] for l in lines)
    pcs=[cost(2026,p)*l['t']/l['q'] for l in lines]
    out[f.rsplit('/',1)[-1]]=dict(lines=len(lines),no_cn=nocn,flags=dict(flags),etd=etds,quarter=f"2026-Q{q}",price=p,estimate=est,
        tonnes=round(T,3),cert=round(T*per_t/p,3),eur=round(T*per_t,2),eur_pc=(round(min(pcs),4),round(max(pcs),4)),
        fob_usd=round(fob,2),pct_fob=round(T*per_t*1.1256/fob*100,2),
        eur_if_2027=round(T*cost(2027,PLAN),2),eur_if_2028=round(T*cost(2028,PLAN),2),
        cn_split=dict(collections.Counter(l['cn'] for l in lines)))
print(json.dumps(out,indent=1,ensure_ascii=False))
tot=sum(v['tonnes'] for v in out.values()); print('PEVEX total t (both in 2026):',round(tot,3),'-> 50 t check:', 'BELOW' if tot<=50 else 'ABOVE')
