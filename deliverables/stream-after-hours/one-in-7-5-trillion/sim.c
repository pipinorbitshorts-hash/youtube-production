#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
static uint64_t s[4]; static inline uint64_t rl(uint64_t x,int k){return x<<k|x>>(64-k);}
static inline uint64_t nx(){uint64_t r=rl(s[1]*5,7)*9,t=s[1]<<17;s[2]^=s[0];s[3]^=s[1];s[1]^=s[2];s[0]^=s[3];s[2]^=t;s[3]=rl(s[3],45);return r;}
int main(int c,char**v){ uint64_t seed=atoi(v[1]); double N=atof(v[2]); for(int i=0;i<4;i++){seed+=0x9E3779B97F4A7C15ULL;uint64_t z=seed;z=(z^z>>30)*0xBF58476D1CE4E5B9ULL;z=(z^z>>27)*0x94D049BB133111EBULL;s[i]=z^z>>31;}
 static uint64_t A[400],B[100]; 
 /* rods: 305 real coin flips per try */
 for(double k=0;k<N;k++){int q=__builtin_popcountll(nx())+__builtin_popcountll(nx())+__builtin_popcountll(nx())+__builtin_popcountll(nx())+__builtin_popcountll(nx()>>15);A[q]++;}
 /* pearls: 262 trades at 20 in 423 per try. gaps between successes, exact geometric */
 double lq=log(1-20./423); for(double k=0;k<N/3;k++){int pos=0,n=0;for(;;){double u=((nx()>>11)+1)*0x1p-53; pos+=1+(int)(log(u)/lq); if(pos>262)break; n++;} B[n]++;}
 for(int i=0;i<400;i++)if(A[i])printf("R %d %lu\n",i,A[i]); for(int i=0;i<100;i++)if(B[i])printf("P %d %lu\n",i,B[i]); }
