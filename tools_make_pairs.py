import sys, json, math
vs=[]
for line in open(sys.argv[1]):
    if line.startswith('v '):
        _,x,y,z=line.split()[:4]; vs.append((float(x),float(y),float(z)))
pairs=[];mid=[]
for i,(x,y,z) in enumerate(vs):
    if abs(x)<0.05: mid.append(i); continue
    if x>0:
        j=min(range(len(vs)),key=lambda k:(vs[k][0]+x)**2+(vs[k][1]-y)**2+(vs[k][2]-z)**2)
        d=math.sqrt((vs[j][0]+x)**2+(vs[j][1]-y)**2+(vs[j][2]-z)**2)
        pairs.append((i,j,round(d,3)))
print(len(pairs),len(mid),max(p[2] for p in pairs))
json.dump({'pairs':[[a,b] for a,b,_ in pairs],'mid':mid},open(sys.argv[2],'w'))
