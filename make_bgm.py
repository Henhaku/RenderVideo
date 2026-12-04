#!/usr/bin/env python3
"""Buat public/audio/bgm.wav (pad + bel + whoosh + gemeretak api + hujan + hitung angka + ding) dari src/timing.ts.
Jalankan ulang setiap kali angka di timing.ts berubah:  python3 scripts/make_bgm.py"""
import numpy as np, wave, re, os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=open(os.path.join(root,'src/timing.ts')).read()
VIDEO_END=float(re.search(r"VIDEO_END_SEC = ([0-9.]+)",src).group(1))
scene_starts=[float(x) for x in re.findall(r"name: '[^']+',\s*start: ([0-9.]+)",src)]
sent=[(float(a),float(b)) for a,b in re.findall(r"start: ([0-9.]+), end: ([0-9.]+)",src)]
sr=32000; n=int(sr*VIDEO_END); t=np.arange(n)/sr
rng=np.random.default_rng(31)
def lp(x,k):
    c=np.concatenate([[0],np.cumsum(x)]); y=np.zeros_like(x); y[:len(x)-k+1]=(c[k:]-c[:len(x)-k+1])/k; return y
def add(buf,sig,t0,gain=1.0):
    i=int(t0*sr)
    if i>=len(buf) or i<0: return
    j=min(len(buf),i+len(sig)); buf[i:j]+=sig[:j-i]*gain
def at(k,p): return sent[k][0]+p*(sent[k][1]-sent[k][0])
pad=(0.5*np.sin(2*np.pi*110*t)+0.35*np.sin(2*np.pi*130.8*t+0.3)+0.28*np.sin(2*np.pi*164.8*t)+0.18*np.sin(2*np.pi*220*t))
pad*=(0.65+0.35*np.sin(2*np.pi*0.06*t))
pad+=np.clip((t-sent[6][0])/6,0,1)*0.3*np.sin(2*np.pi*196*t)
def bell(f,length=4.0):
    tt=np.arange(int(sr*length))/sr
    s=sum(a*np.sin(2*np.pi*f*r*tt)*np.exp(-tt*d) for r,a,d in [(1,1.0,2.6),(2.76,0.45,2.0),(5.4,0.2,1.2)])
    return s*(1-np.exp(-tt*90))
bells=np.zeros(n); tt0=1.5; pool_dark=[220.0,246.9,261.6,329.6]; pool_light=[261.6,293.7,329.6,392.0,440.0]
while tt0<VIDEO_END-4:
    pool=pool_light if tt0>sent[6][0] else pool_dark
    add(bells,bell(pool[rng.integers(len(pool))]),tt0,0.4+0.5*rng.random()); tt0+=2.3+2.0*rng.random()
amb=lp(pad*0.9+bells*1.2,3); amb*=0.02/np.sqrt(np.mean(amb**2))
amb*=np.clip(t/2.0,0,1)*np.clip((VIDEO_END-t)/3.0,0,1)
sfx=np.zeros(n)
def whoosh(t0):
    L=int(sr*0.9); x=np.arange(L)/L; nz=rng.standard_normal(L)
    add(sfx,(lp(nz,6)-lp(nz,40))*np.sin(np.pi*x)**2*(0.4+0.6*x)*2.2,t0)
def tick(t0):
    L=int(sr*0.02); tt=np.arange(L)/sr
    add(sfx,np.sin(2*np.pi*2400*tt)*np.exp(-tt*350)*0.35,t0)
def ding(t0,f=1046.5,amp=0.5): add(sfx,bell(f,2.5)*amp,t0)
def boom(t0,f=60,length=1.6,amp=0.4):
    tt=np.arange(int(sr*length))/sr
    add(sfx,np.sin(2*np.pi*f*tt*(1+0.3*np.exp(-tt*8)))*np.exp(-tt*2.6)*(1-np.exp(-tt*200))*amp,t0)
def counter(a,b,step=0.055):
    x=a
    while x<b: tick(x); x+=step
def crackle(a,b,rate=26,amp=0.22):
    x=a
    while x<b:
        L=int(sr*rng.uniform(0.004,0.02)); tt=np.arange(L)/sr
        add(sfx,rng.standard_normal(L)*np.exp(-tt*rng.uniform(150,500))*amp*rng.random(),x)
        x+=rng.exponential(1.0/rate)
for st in scene_starts[1:]: whoosh(max(0,st-0.25))
crackle(sent[1][0]+1,sent[2][1])
counter(at(1,0.3),at(1,0.55)); counter(at(1,0.65),at(1,0.85))
ding(at(1,0.28),880,0.35); ding(at(1,0.62),880,0.35)
counter(at(2,0.2),at(2,0.5)); counter(at(2,0.55),at(2,0.85))
ding(at(2,0.18),784,0.35); ding(at(2,0.52),784,0.35)
boom(at(3,0.35),58,1.8,0.45); ding(at(3,0.35),1174.7,0.5)
boom(at(3,0.8),52,1.8,0.45); ding(at(3,0.8),988,0.4)
crackle(sent[4][0],sent[4][1])
counter(at(4,0.12),at(4,0.5),0.04); counter(at(4,0.5),at(4,0.7),0.07)
ding(at(4,0.5),1046.5,0.5); boom(at(4,0.8),55,1.4,0.35)
ding(at(5,0.15),880,0.35); ding(at(5,0.55),784,0.35); counter(at(5,0.58),at(5,0.8),0.05)
nz=rng.standard_normal(n); rain=lp(nz,4)-lp(nz,60); rain*=0.05/np.sqrt(np.mean(rain**2))
env=np.interp(t,[0,sent[6][0],at(6,0.35),sent[7][0],sent[7][1]+1.5,VIDEO_END],[0,0,0.9,0.7,0.0,0.0])
drops=np.zeros(n)
for _ in range(int((sent[7][1]-sent[6][0])*45)):
    L=int(sr*0.012); tt=np.arange(L)/sr
    add(drops,np.sin(2*np.pi*(1800+rng.random()*2500)*tt)*np.exp(-tt*400),rng.uniform(sent[6][0],sent[7][1]),0.5*rng.random())
rainmix=(rain+drops*0.25)*env
ding(at(8,0.62),1318.5,0.6)
sfx*=0.5
mix=amb+sfx+rainmix
mix=np.tanh(mix*1.5)/1.5
mx=np.max(np.abs(mix)); mix=mix*(0.9/mx if mx>0.9 else 1)
print("rms dBFS %.1f peak %.1f"%(20*np.log10(np.sqrt(np.mean(mix**2))),20*np.log10(np.max(np.abs(mix)))))
os.makedirs(os.path.join(root,'public/audio'),exist_ok=True)
with wave.open(os.path.join(root,'public/audio/bgm.wav'),'wb') as o:
    o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').tobytes())
