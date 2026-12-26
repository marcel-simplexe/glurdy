"""Measure GGUF metadata and tensor data separately, without reading weights."""
import sys,struct,os
for path in sys.argv[1:]:
 with open(path,'rb') as f:
  def take(fmt):
   return struct.unpack('<'+fmt,f.read(struct.calcsize('<'+fmt)))[0]
  def string():
   return f.read(take('Q'))
  def skip(t,n=1):
   if t==8:
    for _ in range(n): f.seek(take('Q'),1)
   elif t==9:
    skip(take('I'),take('Q'))
   else: f.seek([1,1,2,2,4,4,4,1,0,0,8,8,8][t]*n,1)
  assert f.read(4)==b'GGUF' and take('I')==3
  tensors=take('Q')
  tokenizer=0
  for _ in range(take('Q')):
   start=f.tell()
   key=string()
   skip(take('I'))
   if key.startswith(b'tokenizer.'):tokenizer+=f.tell()-start
  for _ in range(tensors):
   string()
   f.seek(take('I')*8+12,1)
  offset=(f.tell()+31)//32*32
  print(path,'tokenizer',tokenizer,'other',offset-tokenizer,'data',os.stat(path).st_size-offset)
