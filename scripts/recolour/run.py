import sys,json; sys.path.insert(0,'/tmp/rc'); from mask import make
cfg=json.load(open('/tmp/rc/cfg.json'))
out={}
for n,c in cfg.items():
    out[n]=round(make(n,f'/tmp/rc/{n}-mask.png',**c),1)
json.dump(out,open('/tmp/rc/ref.json','w'),indent=0); print(out)
