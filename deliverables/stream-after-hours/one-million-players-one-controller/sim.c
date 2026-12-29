// toy crowd: one hero, delayed screens. '#'=wall '.'=floor 'v'=drop (one-way down) S G
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define H 9
#define W 20
static const char*M[H]={"####################","#......#############","#.####.#############","#.####.#############","#.####............G#","#.vvvvvvvvvvvvvvvvv#","#..................#","#S.................#","####################"};
static int opt[H][W],dist[H][W]; static const int DY[4]={-1,1,0,0},DX[4]={0,0,-1,1};
static int step(int p,int a){int y=p/W,x=p%W,ny=y+DY[a],nx=x+DX[a];char c=M[ny][nx]; if(c=='#')return p; if(c=='v'){ if(a==1){return (ny+1)*W+nx;} return p;} return ny*W+nx;}
static unsigned long long s_;static inline double r01(){s_^=s_<<13;s_^=s_>>7;s_^=s_<<17;return (s_>>11)*(1.0/9007199254740992.0);}
int main(int c,char**v){int lag=atoi(v[1]);double noise=atof(v[2]),gr=atof(v[3]);int runs=atoi(v[4]);long cap=atol(v[5]);s_=88172645463325252ULL+atoi(v[6])*7919;int trace=c>7;
 int g=-1,s=-1;for(int y=0;y<H;y++)for(int x=0;x<W;x++){dist[y][x]=9999;if(M[y][x]=='G')g=y*W+x;if(M[y][x]=='S')s=y*W+x;}dist[g/W][g%W]=0;
 for(int k=0;k<400;k++)for(int p=0;p<H*W;p++){if(M[p/W][p%W]=='#'||M[p/W][p%W]=='v')continue;for(int a=0;a<4;a++){int q=step(p,a);if(q!=p&&dist[q/W][q%W]+1<dist[p/W][p%W]){dist[p/W][p%W]=dist[q/W][q%W]+1;opt[p/W][p%W]=a;}}}
 if(c>8){fprintf(stderr,"dist %d\n",dist[s/W][s%W]);}
 double sum=0;int done=0;long*all=malloc(runs*sizeof(long));int hist[256];
 for(int r=0;r<runs;r++){for(int i=0;i<256;i++)hist[i]=s;int p=s;long t=0;while(p!=g&&t<cap){int old=hist[(t+256-lag)&255];double u=r01();int a;if(u<noise)a=(int)(r01()*4);else if(u<noise+gr)a=1;else a=(old==g)?3:opt[old/W][old%W];p=step(p,a);t++;hist[t&255]=p;if(trace&&r==0)printf("%d %d\n",p,a);}
  all[r]=t;sum+=t;done+=p==g;}
 int cmp(const void*a,const void*b){long x=*(long*)a,y=*(long*)b;return (x>y)-(x<y);}qsort(all,runs,sizeof(long),cmp);
 if(!trace)printf("lag %d noise %.2f gr %.2f finished %d/%d mean %.0f median %ld p90 %ld\n",lag,noise,gr,done,runs,sum/runs,all[runs/2],all[runs*9/10]);}
