import numpy as np, json, sys
from PIL import Image, ImageFilter
SRC='/home/user/cranium-website/public/images/products/'
def lab(rgb):
    c=rgb/255.0
    c=np.where(c>0.04045,((c+0.055)/1.055)**2.4,c/12.92)
    M=np.array([[0.4124,0.3576,0.1805],[0.2126,0.7152,0.0722],[0.0193,0.1192,0.9505]])
    xyz=c@M.T/np.array([0.9505,1.0,1.089])
    f=np.where(xyz>0.008856,np.cbrt(xyz),7.787*xyz+16/116)
    L=116*f[...,1]-16; a=500*(f[...,0]-f[...,1]); b=200*(f[...,1]-f[...,2])
    return L,a,b
def make(name, out, ab_tol=9, Lmin=8, Lmax=101, exclude=None, seedfrac=None, flood=None, Lcut=None, topline=None, brighttop=None):
    im=Image.open(SRC+name+'.webp').convert('RGBA')
    arr=np.asarray(im).astype(float); rgb=arr[...,:3]; A=arr[...,3]
    L,a,b=lab(rgb)
    op=A>200
    # reference: median a,b of mid-luminance opaque pixels within seed window (or whole)
    h,w=A.shape
    if seedfrac:
        x0,y0,x1,y1=seedfrac; sel=np.zeros_like(op); sel[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=True; sel&=op
    else: sel=op
    ra,rb=np.median(a[sel]),np.median(b[sel]); rL=np.median(L[sel])
    # chroma tolerance scales: allow lower chroma in shadows
    d=np.hypot(a-ra*np.clip(L/rL,0.4,1.2), b-rb*np.clip(L/rL,0.4,1.2))
    m=(d<ab_tol)&(L>Lmin)&(L<Lmax)&(A>245)
    if exclude:
        for (x0,y0,x1,y1) in exclude:
            m[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=False
    if brighttop:
        yy=np.arange(h)[:,None]<brighttop[0]*h
        m&=~(yy&(L>brighttop[1]))
    if topline:
        dark=(L<topline[1])&(A>245)
        lim=int(topline[0]*h)
        for x in range(w):
            ys=np.nonzero(dark[:lim,x])[0]
            if len(ys): m[:ys.max()+3,x]=False
    if Lcut is not None:
        m&=~((L>Lcut[0])&(np.hypot(a,b)>Lcut[1]))
    if flood:
        from PIL import ImageDraw
        tmp=Image.fromarray((m*100).astype('uint8'))
        mm0=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)))>128
        tmp=Image.fromarray((mm0*100).astype('uint8')).copy()
        ys,xs=np.nonzero(mm0)
        for (fx,fy) in flood:
            k=np.argmin((xs-fx*w)**2+(ys-fy*h)**2)
            ImageDraw.floodfill(tmp,(int(xs[k]),int(ys[k])),255)
        m=np.asarray(tmp)==255
    mi=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
    mi.save(out)
    # reference luminance (Rec.709 luma in sRGB space) of masked pixels
    Y=0.2126*rgb[...,0]+0.7152*rgb[...,1]+0.0722*rgb[...,2]
    mm=np.asarray(mi)>128
    return float(np.percentile(Y[mm],60)) if mm.any() else 128.0
