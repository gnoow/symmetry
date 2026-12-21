import { FilesetResolver, FaceLandmarker } from './vision_bundle.mjs';
const PAIRS=[[248,3],[249,7],[250,20],[251,21],[252,22],[253,23],[254,24],[255,25],[256,26],[257,27],[258,28],[259,29],[260,30],[261,31],[262,32],[263,33],[264,34],[265,35],[266,36],[267,37],[268,38],[269,39],[270,40],[271,41],[272,42],[273,43],[274,44],[275,45],[276,46],[277,47],[278,48],[279,49],[280,50],[281,51],[282,52],[283,53],[284,54],[285,55],[286,56],[287,57],[288,58],[289,59],[290,60],[291,61],[292,62],[293,63],[294,64],[295,65],[296,66],[297,67],[298,68],[299,69],[300,70],[301,71],[302,72],[303,73],[304,74],[305,75],[306,76],[307,77],[308,78],[309,79],[310,80],[311,81],[312,82],[313,83],[314,84],[315,85],[316,86],[317,87],[318,88],[319,89],[320,90],[321,91],[322,92],[323,93],[324,95],[325,96],[326,97],[327,98],[328,99],[329,100],[330,101],[331,102],[332,103],[333,104],[334,105],[335,106],[336,107],[337,108],[338,109],[339,110],[340,111],[341,112],[342,113],[343,114],[344,115],[345,116],[346,117],[347,118],[348,119],[349,120],[350,121],[351,122],[352,123],[353,124],[354,125],[355,126],[356,127],[357,128],[358,129],[359,130],[360,131],[361,132],[362,133],[363,134],[364,135],[365,136],[366,137],[367,138],[368,139],[369,140],[370,141],[371,142],[372,143],[373,144],[374,145],[375,146],[376,147],[377,148],[378,149],[379,150],[380,153],[381,154],[382,155],[383,156],[384,157],[385,158],[386,159],[387,160],[388,161],[389,162],[390,163],[391,165],[392,166],[393,167],[394,169],[395,170],[396,171],[397,172],[398,173],[399,174],[400,176],[401,177],[402,178],[403,179],[404,180],[405,181],[406,182],[407,183],[408,184],[409,185],[410,186],[411,187],[412,188],[413,189],[414,190],[415,191],[416,192],[417,193],[418,194],[419,196],[420,198],[421,201],[422,202],[423,203],[424,204],[425,205],[426,206],[427,207],[428,208],[429,209],[430,210],[431,211],[432,212],[433,213],[434,214],[435,215],[436,216],[437,217],[438,218],[439,219],[440,220],[441,221],[442,222],[443,223],[444,224],[445,225],[446,226],[447,227],[448,228],[449,229],[450,230],[451,231],[452,232],[453,233],[454,234],[455,235],[456,236],[457,237],[458,238],[459,239],[460,240],[461,241],[462,242],[463,243],[464,244],[465,245],[466,246],[467,247]];
const MID=[0,1,2,4,5,6,8,9,10,11,12,13,14,15,16,17,18,19,94,151,152,164,168,175,195,197,199,200];
{
const $ = id => document.getElementById(id);
const base = new URL('./', import.meta.url).href;
const LEFT_SET = new Set(PAIRS.map(p => p[0]));

// Regions, listed by subject-side landmark ids from both sides (any pair touching the set counts)
const REG = {
  Brows: [46,53,52,65,55,70,63,105,66,107,276,283,282,295,285,300,293,334,296,336],
  Eyes: [33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246,263,249,390,373,374,380,381,382,362,398,384,385,386,387,388,466],
  Cheeks: [50,280,205,425,187,411,123,352,116,345,117,346,118,347,101,330,36,266,142,371,207,427,147,376,213,433,192,416],
  Nose: [98,327,129,358,49,279,48,278,64,294,102,331,115,344,114,343,217,437,198,420,131,360,220,440,45,275,44,274,59,289,60,290,75,305,97,326,99,328,240,460,235,455,219,439,218,438,79,309,166,392,165,391],
  Mouth: [61,146,91,181,84,314,405,321,375,291,409,270,269,267,37,39,40,185,78,95,88,178,87,317,402,318,324,308,415,310,311,312,82,81,80,191],
  Jaw: [338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
};
const CANON=[0.00,-3.41,5.98,0.00,-1.13,7.48,0.00,-2.09,6.06,-0.46,0.96,6.63,0.00,-0.46,7.59,0.00,0.37,7.24,0.00,2.47,5.79,-4.25,2.58,3.28,0.00,4.02,5.28,0.00,4.89,5.39,0.00,8.26,4.48,0.00,-3.71,5.86,0.00,-3.92,5.57,0.00,-3.99,5.22,0.00,-4.54,5.40,0.00,-4.75,5.53,0.00,-5.02,5.60,0.00,-5.37,5.54,0.00,-6.15,5.07,0.00,-1.50,7.11,-0.42,-1.47,6.45,-7.09,5.43,0.10,-2.63,2.04,3.85,-3.20,1.99,3.80,-3.78,2.04,3.65,-4.47,2.42,3.16,-2.16,2.19,3.85,-3.21,3.22,4.12,-2.67,3.21,4.09,-3.75,3.17,3.97,-4.16,3.06,3.72,-5.06,1.93,2.78,-2.27,-7.43,4.39,-4.45,2.66,3.17,-7.21,2.26,0.07,-5.80,2.35,2.20,-2.84,-0.72,4.43,-0.71,-3.33,5.88,-0.61,-3.92,5.44,-1.43,-3.50,5.50,-1.91,-3.80,5.03,-1.13,-3.97,5.19,-1.56,-4.08,4.84,-2.65,-5.00,4.19,-0.43,-1.09,7.36,-0.50,-0.48,7.44,-5.25,3.88,3.36,-1.72,0.97,4.56,-1.61,-0.94,5.81,-1.65,-0.61,5.58,-4.77,-0.70,3.53,-0.48,0.30,7.10,-3.73,4.51,4.55,-4.59,4.30,4.05,-6.28,6.62,1.43,-1.22,4.14,5.11,-2.19,3.10,4.00,-3.10,-4.35,4.10,-6.72,-4.79,-1.75,-1.19,-1.31,5.74,-0.73,-1.59,5.83,-2.46,-4.34,4.28,-2.20,-4.30,4.16,-4.99,4.80,3.75,-1.59,-1.26,5.46,-2.64,4.52,4.92,-2.76,5.10,5.02,-3.52,8.01,3.73,-5.60,5.72,2.72,-3.06,6.57,4.53,-5.72,4.25,2.83,-6.37,4.79,1.59,-0.67,-3.69,5.74,-1.26,-3.79,5.42,-1.73,-3.95,5.00,-1.04,-1.46,5.66,-2.32,-4.33,4.26,-2.06,-4.48,4.52,-2.15,-4.28,4.04,-0.95,-1.04,6.51,-1.47,-4.04,4.60,-1.02,-3.99,4.93,-0.53,-3.99,5.14,-0.77,-6.10,4.99,-0.70,-5.29,5.45,-0.67,-4.95,5.51,-0.63,-4.70,5.45,-0.58,-4.52,5.34,-1.54,-4.42,4.75,-1.62,-4.48,4.81,-1.73,-4.62,4.85,-1.84,-4.83,4.82,-2.37,-3.11,4.87,-7.54,-1.05,-2.43,0.00,-1.72,6.60,-1.83,-4.40,4.40,-1.93,-4.41,4.50,-0.60,-2.01,5.87,-1.41,-1.71,5.24,-0.66,-1.82,5.86,-2.34,0.57,4.29,-3.33,0.10,4.11,-1.73,-0.92,5.27,-5.13,7.49,2.66,-4.54,6.32,3.68,-3.99,5.11,4.47,-2.17,-5.44,4.46,-1.40,5.01,5.32,-1.62,6.60,4.92,-1.89,8.24,4.27,-4.20,2.24,3.38,-5.73,1.41,2.43,-1.86,2.36,3.84,-4.99,3.07,3.08,-1.30,1.42,4.83,-1.31,-0.67,6.42,-6.47,0.94,1.69,-5.26,0.95,2.97,-4.43,0.72,3.52,-3.30,0.86,3.87,-2.43,1.13,4.04,-1.82,1.47,4.22,-0.56,2.31,5.57,-6.34,-0.53,1.88,-5.59,3.21,2.69,-0.24,-1.46,7.07,-1.61,0.34,4.90,-7.74,2.36,-2.01,-1.39,1.85,4.45,-1.79,-0.98,4.85,-4.67,2.66,3.08,-1.33,-0.28,6.10,-7.27,-2.89,-2.25,-1.86,2.59,3.76,-0.92,0.07,6.67,-5.00,-6.14,1.89,-5.09,-7.18,0.71,-7.16,-0.81,-0.07,-5.84,-5.25,0.92,-6.85,3.66,0.72,-2.41,-8.26,4.12,-0.18,-1.69,6.57,-2.10,-0.16,4.57,-6.41,2.24,1.56,-3.67,2.36,3.64,-3.18,2.29,3.78,-2.20,-4.60,4.48,-6.23,-1.94,1.66,-1.29,-9.30,4.09,-3.21,-8.53,2.80,-4.07,-7.99,1.93,0.00,6.55,5.03,0.00,-9.40,4.26,-2.72,2.32,3.78,-2.29,2.40,3.70,-2.00,2.50,3.69,-6.13,3.40,2.04,-2.29,2.89,3.78,-2.72,2.96,3.87,-3.18,2.96,3.88,-3.67,2.93,3.72,-4.02,2.86,3.48,-7.56,4.11,-0.99,-4.02,2.48,3.44,0.00,-2.52,5.93,-1.78,-2.68,5.21,-1.22,-1.18,5.95,-0.73,-2.54,5.82,0.00,3.27,5.24,-4.14,-7.00,2.67,-3.31,-7.66,3.38,-1.31,-8.64,4.70,-5.94,-6.22,-0.63,-2.00,2.74,3.74,-0.90,1.24,5.75,0.00,-8.77,4.89,-2.31,-8.97,3.61,-6.95,-2.44,-0.13,-1.10,-4.46,5.12,-1.18,-4.58,5.19,-1.26,-4.79,5.24,-1.33,-5.11,5.21,-1.55,-5.82,4.76,-1.95,-4.18,4.43,-2.12,-4.14,4.56,-2.29,-4.05,4.58,-2.85,-3.67,4.48,-5.28,-2.24,2.86,-0.95,1.91,5.20,-1.31,3.10,4.23,-1.78,2.86,3.88,-1.85,-4.10,4.25,-5.44,-4.03,2.11,-0.77,3.18,4.86,-1.94,-6.61,4.52,0.00,1.06,6.77,-0.52,1.58,6.15,0.00,1.73,6.32,-1.25,0.23,5.68,0.00,-7.94,5.18,0.00,-6.99,5.15,-1.00,-6.93,4.98,-3.29,-5.38,3.80,-2.31,-1.57,4.59,-2.68,-6.11,4.10,-3.83,-1.54,4.14,-2.96,-2.27,4.44,-4.39,-2.68,3.64,-1.22,-7.83,4.97,-1.54,-0.14,5.20,-3.88,-6.04,3.31,-3.08,-6.81,3.81,-3.75,-4.50,3.73,-6.09,-3.21,1.47,-4.59,-4.73,2.98,-6.58,-3.94,0.07,-3.49,-3.20,4.13,-1.26,0.80,5.31,-1.13,-0.93,6.54,-1.44,-1.14,5.91,-0.92,-0.53,7.00,-1.76,3.53,4.33,-2.63,3.71,4.36,-3.39,3.72,4.31,-4.08,3.68,4.08,-4.62,3.47,3.65,-5.17,2.54,2.67,-7.30,0.76,-0.05,-4.71,1.65,3.11,-4.07,1.48,3.48,-3.27,1.47,3.73,-2.53,1.62,3.87,-1.97,1.86,3.96,-1.58,2.10,4.08,-7.66,0.67,-2.44,-1.40,-1.34,5.63,-0.88,0.66,6.23,-0.77,-0.97,7.08,-0.46,-1.33,6.79,-0.75,-1.07,6.80,-1.24,-1.59,5.48,-0.39,-1.41,6.96,-0.32,-1.61,6.51,-1.64,2.56,3.86,-1.26,2.47,4.20,-1.03,2.38,4.62,-4.25,2.77,3.32,-4.53,2.91,3.34,0.46,0.96,6.63,4.25,2.58,3.28,0.42,-1.47,6.45,7.09,5.43,0.10,2.63,2.04,3.85,3.20,1.99,3.80,3.78,2.04,3.65,4.47,2.42,3.16,2.16,2.19,3.85,3.21,3.22,4.12,2.67,3.21,4.09,3.75,3.17,3.97,4.16,3.06,3.72,5.06,1.93,2.78,2.27,-7.43,4.39,4.45,2.66,3.17,7.21,2.26,0.07,5.80,2.35,2.20,2.84,-0.72,4.43,0.71,-3.33,5.88,0.61,-3.92,5.44,1.43,-3.50,5.50,1.91,-3.80,5.03,1.13,-3.97,5.19,1.56,-4.08,4.84,2.65,-5.00,4.19,0.43,-1.09,7.36,0.50,-0.48,7.44,5.25,3.88,3.36,1.72,0.97,4.56,1.61,-0.94,5.81,1.65,-0.61,5.58,4.77,-0.70,3.53,0.48,0.30,7.10,3.73,4.51,4.55,4.59,4.30,4.05,6.28,6.62,1.43,1.22,4.14,5.11,2.19,3.10,4.00,3.10,-4.35,4.10,6.72,-4.79,-1.75,1.19,-1.31,5.74,0.73,-1.59,5.83,2.46,-4.34,4.28,2.20,-4.30,4.16,4.99,4.80,3.75,1.59,-1.26,5.46,2.64,4.52,4.92,2.76,5.10,5.02,3.52,8.01,3.73,5.60,5.72,2.72,3.06,6.57,4.53,5.72,4.25,2.83,6.37,4.79,1.59,0.67,-3.69,5.74,1.26,-3.79,5.42,1.73,-3.95,5.00,1.04,-1.46,5.66,2.32,-4.33,4.26,2.06,-4.48,4.52,2.15,-4.28,4.04,0.95,-1.04,6.51,1.47,-4.04,4.60,1.02,-3.99,4.93,0.53,-3.99,5.14,0.77,-6.10,4.99,0.70,-5.29,5.45,0.67,-4.95,5.51,0.63,-4.70,5.45,0.58,-4.52,5.34,1.54,-4.42,4.75,1.62,-4.48,4.81,1.73,-4.62,4.85,1.84,-4.83,4.82,2.37,-3.11,4.87,7.54,-1.05,-2.43,1.83,-4.40,4.40,1.93,-4.41,4.50,0.60,-2.01,5.87,1.41,-1.71,5.24,0.66,-1.82,5.86,2.34,0.57,4.29,3.33,0.10,4.11,1.73,-0.92,5.27,5.13,7.49,2.66,4.54,6.32,3.68,3.99,5.11,4.47,2.17,-5.44,4.46,1.40,5.01,5.32,1.62,6.60,4.92,1.89,8.24,4.27,4.20,2.24,3.38,5.73,1.41,2.43,1.86,2.36,3.84,4.99,3.07,3.08,1.30,1.42,4.83,1.31,-0.67,6.42,6.47,0.94,1.69,5.26,0.95,2.97,4.43,0.72,3.52,3.30,0.86,3.87,2.43,1.13,4.04,1.82,1.47,4.22,0.56,2.31,5.57,6.34,-0.53,1.88,5.59,3.21,2.69,0.24,-1.46,7.07,1.61,0.34,4.90,7.74,2.36,-2.01,1.39,1.85,4.45,1.79,-0.98,4.85,4.67,2.66,3.08,1.33,-0.28,6.10,7.27,-2.89,-2.25,1.86,2.59,3.76,0.92,0.07,6.67,5.00,-6.14,1.89,5.09,-7.18,0.71,7.16,-0.81,-0.07,5.84,-5.25,0.92,6.85,3.66,0.72,2.41,-8.26,4.12,0.18,-1.69,6.57,2.10,-0.16,4.57,6.41,2.24,1.56,3.67,2.36,3.64,3.18,2.29,3.78,2.20,-4.60,4.48,6.23,-1.94,1.66,1.29,-9.30,4.09,3.21,-8.53,2.80,4.07,-7.99,1.93,2.72,2.32,3.78,2.29,2.40,3.70,2.00,2.50,3.69,6.13,3.40,2.04,2.29,2.89,3.78,2.72,2.96,3.87,3.18,2.96,3.88,3.67,2.93,3.72,4.02,2.86,3.48,7.56,4.11,-0.99,4.02,2.48,3.44,1.78,-2.68,5.21,1.22,-1.18,5.95,0.73,-2.54,5.82,4.14,-7.00,2.67,3.31,-7.66,3.38,1.31,-8.64,4.70,5.94,-6.22,-0.63,2.00,2.74,3.74,0.90,1.24,5.75,2.31,-8.97,3.61,6.95,-2.44,-0.13,1.10,-4.46,5.12,1.18,-4.58,5.19,1.26,-4.79,5.24,1.33,-5.11,5.21,1.55,-5.82,4.76,1.95,-4.18,4.43,2.12,-4.14,4.56,2.29,-4.05,4.58,2.85,-3.67,4.48,5.28,-2.24,2.86,0.95,1.91,5.20,1.31,3.10,4.23,1.78,2.86,3.88,1.85,-4.10,4.25,5.44,-4.03,2.11,0.77,3.18,4.86,1.94,-6.61,4.52,0.52,1.58,6.15,1.25,0.23,5.68,1.00,-6.93,4.98,3.29,-5.38,3.80,2.31,-1.57,4.59,2.68,-6.11,4.10,3.83,-1.54,4.14,2.96,-2.27,4.44,4.39,-2.68,3.64,1.22,-7.83,4.97,1.54,-0.14,5.20,3.88,-6.04,3.31,3.08,-6.81,3.81,3.75,-4.50,3.73,6.09,-3.21,1.47,4.59,-4.73,2.98,6.58,-3.94,0.07,3.49,-3.20,4.13,1.26,0.80,5.31,1.13,-0.93,6.54,1.44,-1.14,5.91,0.92,-0.53,7.00,1.76,3.53,4.33,2.63,3.71,4.36,3.39,3.72,4.31,4.08,3.68,4.08,4.62,3.47,3.65,5.17,2.54,2.67,7.30,0.76,-0.05,4.71,1.65,3.11,4.07,1.48,3.48,3.27,1.47,3.73,2.53,1.62,3.87,1.97,1.86,3.96,1.58,2.10,4.08,7.66,0.67,-2.44,1.40,-1.34,5.63,0.88,0.66,6.23,0.77,-0.97,7.08,0.46,-1.33,6.79,0.75,-1.07,6.80,1.24,-1.59,5.48,0.39,-1.41,6.96,0.32,-1.61,6.51,1.64,2.56,3.86,1.26,2.47,4.20,1.03,2.38,4.62,4.25,2.77,3.32,4.53,2.91,3.34];

// Rotate the detected 3D landmarks onto MediaPipe's canonical face (Horn's quaternion method), so a slightly
// turned or tilted head is measured as if facing the camera. Returns frontal [x, y] points, y down.
function jacobi4(A) {
  const a = A.map(r => r.slice()), v = [[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
  for (let sweep = 0; sweep < 50; sweep++) {
    let off = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) off += a[i][j] * a[i][j];
    if (off < 1e-18) break;
    for (let p = 0; p < 4; p++) for (let q = p + 1; q < 4; q++) {
      if (Math.abs(a[p][q]) < 1e-15) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < 4; k++) { const akp = a[k][p], akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
      for (let k = 0; k < 4; k++) { const apk = a[p][k], aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < 4; k++) { const vkp = v[k][p], vkq = v[k][q]; v[k][p] = c * vkp - s * vkq; v[k][q] = s * vkp + c * vkq; }
    }
  }
  let best = 0; for (let i = 1; i < 4; i++) if (a[i][i] > a[best][best]) best = i;
  return [v[0][best], v[1][best], v[2][best], v[3][best]];
}
function frontalize(lm, w, h) {
  const N = 468, Q = [], C = [];
  for (let i = 0; i < N; i++) { Q.push([lm[i].x * w, -lm[i].y * h, -lm[i].z * w]); C.push([CANON[3 * i], CANON[3 * i + 1], CANON[3 * i + 2]]); }
  const mean = A => A.reduce((m, p) => [m[0] + p[0] / N, m[1] + p[1] / N, m[2] + p[2] / N], [0, 0, 0]);
  const mq = mean(Q), mc = mean(C);
  const S = [[0,0,0],[0,0,0],[0,0,0]]; let qq = 0, cc = 0;
  for (let i = 0; i < N; i++) {
    const a = [Q[i][0] - mq[0], Q[i][1] - mq[1], Q[i][2] - mq[2]], b = [C[i][0] - mc[0], C[i][1] - mc[1], C[i][2] - mc[2]];
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) S[r][k] += a[r] * b[k];
    qq += a[0] * a[0] + a[1] * a[1] + a[2] * a[2]; cc += b[0] * b[0] + b[1] * b[1] + b[2] * b[2];
  }
  const [[Sxx, Sxy, Sxz], [Syx, Syy, Syz], [Szx, Szy, Szz]] = S;
  const [q0, q1, q2, q3] = jacobi4([
    [Sxx + Syy + Szz, Syz - Szy, Szx - Sxz, Sxy - Syx],
    [Syz - Szy, Sxx - Syy - Szz, Sxy + Syx, Szx + Sxz],
    [Szx - Sxz, Sxy + Syx, -Sxx + Syy - Szz, Syz + Szy],
    [Sxy - Syx, Szx + Sxz, Syz + Szy, -Sxx - Syy + Szz]]);
  const R = [
    [q0*q0 + q1*q1 - q2*q2 - q3*q3, 2*(q1*q2 - q0*q3), 2*(q1*q3 + q0*q2)],
    [2*(q1*q2 + q0*q3), q0*q0 - q1*q1 + q2*q2 - q3*q3, 2*(q2*q3 - q0*q1)],
    [2*(q1*q3 - q0*q2), 2*(q2*q3 + q0*q1), q0*q0 - q1*q1 - q2*q2 + q3*q3]];
  const sc = Math.sqrt(cc / qq) * 100;   // canonical cm x 100, so the numbers look like pixels
  return lm.map(p => {
    const a = [p.x * w - mq[0], -p.y * h - mq[1], -p.z * w - mq[2]];
    const x = R[0][0] * a[0] + R[0][1] * a[1] + R[0][2] * a[2], y = R[1][0] * a[0] + R[1][1] * a[1] + R[1][2] * a[2];
    return { x: x * sc, y: -y * sc };
  });
}

// midline anchored on forehead and nose bridge only, so a drooping mouth or shifted chin cannot pull it
const MID_STABLE = [10, 151, 9, 8, 168, 6, 197, 195, 5];
const regPairs = {};
for (const [k, ids] of Object.entries(REG)) { const s = new Set(ids); regPairs[k] = PAIRS.filter(([a, b]) => s.has(a) || s.has(b)); }

const toScore = m => Math.max(0, Math.min(100, Math.round(100 - 600 * m)));
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const len = a => Math.hypot(a[0], a[1]);
const deg = r => r * 180 / Math.PI;

function pose(mat) {
  if (!mat) return null;
  const d = mat.data;
  // column-major 4x4: element (r,c) at d[c*4+r]
  const R = (r, c) => d[c * 4 + r];
  return {
    yaw: deg(Math.atan2(R(0, 2), R(2, 2))),
    pitch: deg(Math.atan2(R(2, 1), R(1, 1))),
    roll: deg(Math.atan2(R(1, 0), R(0, 0))),
    raw: Array.from(d)
  };
}

function bs(res) {
  const o = {};
  (res.faceBlendshapes?.[0]?.categories || []).forEach(c => o[c.categoryName] = c.score);
  return o;
}

function geometry(lm, w, h) {
  const P = lm.map(p => [p.x * w, p.y * h]);
  // midline: PCA through midline points
  const pts = MID_STABLE.map(i => P[i]);
  const c = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0]);
  let sxx = 0, syy = 0, sxy = 0;
  for (const p of pts) { const q = sub(p, c); sxx += q[0] * q[0]; syy += q[1] * q[1]; sxy += q[0] * q[1]; }
  const th = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  let u = [Math.cos(th), Math.sin(th)];
  if (Math.abs(u[1]) < Math.abs(u[0])) u = [-u[1], u[0]];
  if (u[1] < 0) u = [-u[0], -u[1]];           // u points down the face
  let n = [-u[1], u[0]];
  if (dot(sub(P[263], c), n) < 0) n = [-n[0], -n[1]]; // n points to the subject's left
  const refl = p => { const k = dot(sub(p, c), n); return [p[0] - 2 * k * n[0], p[1] - 2 * k * n[1]]; };
  const iod = len(sub(P[263], P[33]));
  return { P, c, u, n, refl, iod };
}

// Each feature: measured value (in % of eye width unless noted), the normal range, and points lost per unit beyond it
const FEAT = {
  mouthTilt:  { w: 3.0, ok: 1.5 },   // corner height difference
  mouthShift: { w: 2.0, ok: 2.0 },   // corners' distance from midline differs
  lipCenter:  { w: 3.0, ok: 1.5 },   // lip center off the midline
  eyeHeight:  { w: 3.0, ok: 1.5 },   // one eye sits lower
  eyeOpen:    { w: 1.2, ok: 10 },    // % difference in eye opening
  brow:       { w: 1.5, ok: 2.5 },   // brow height above eye
  nose:       { w: 2.0, ok: 2.0 },   // nostril wings' distance from midline differs
  chin:       { w: 1.5, ok: 2.5 },   // chin off the midline
  cheek:      { w: 1.5, ok: 3.0 }    // cheek contour width differs
};
const REGION_FEATS = { Brows: ['brow'], Eyes: ['eyeHeight', 'eyeOpen'], Cheeks: ['cheek'], Nose: ['nose'], Mouth: ['mouthTilt', 'mouthShift', 'lipCenter'], Jaw: ['chin'] };
const penalty = (k, v) => Math.max(0, Math.abs(v) - FEAT[k].ok) * FEAT[k].w;

function analyze(lm, w, h) {
  const g = geometry(lm, w, h);   // image space, for drawing
  const fr = lm.length >= 468 && lm[0].z !== undefined ? geometry(frontalize(lm, w, h), 1, 1) : g;   // pose-corrected, for measuring
  const { P, u, n, refl, iod } = fr;
  const dev = ([a, b]) => len(sub(P[a], refl(P[b]))) / iod;
  // 75th percentile, so a strongly uneven area is not averaged away by the many points that match
  const p75 = arr => { const d = arr.map(dev).sort((x, y) => x - y); return d[Math.floor(d.length * 0.75)]; };
  const down = i => dot(sub(P[i], fr.c), u);      // larger = lower on the face
  const side = i => dot(sub(P[i], fr.c), n);      // + = toward the subject's left
  const pct = v => Math.round(v / iod * 1000) / 10;
  const f = {};
  f.mouthTilt = pct(down(61) - down(291));                 // + = left corner higher
  f.mouthShift = pct(side(291) + side(61));                // + = left corner farther from midline
  f.lipCenter = pct((side(0) + side(17) + side(13) + side(14)) / 4); // + = lips shifted to the left
  const eyeY = (a, b) => (down(a) + down(b)) / 2;
  f.eyeHeight = pct(eyeY(362, 263) - eyeY(133, 33));      // + = left eye lower
  const openL = down(374) - down(386), openR = down(145) - down(159);
  f.eyeOpen = Math.round((openL / Math.max(openR, 1e-6) - 1) * 100); // + = left eye more open
  f.brow = pct((down(386) - down(334)) - (down(159) - down(105))); // + = left brow higher above its eye
  f.nose = pct(side(327) + side(98));                      // + = left nostril wing farther out
  f.chin = pct(side(152));                                 // + = chin toward the left
  f.cheek = pct(side(454) + side(234));                    // + = left cheek wider
  const meshM = p75(PAIRS);
  let lost = Math.max(0, meshM - 0.02) * 300;
  const regions = {};
  for (const [k, feats] of Object.entries(REGION_FEATS)) {
    const fl = feats.reduce((t, x) => t + penalty(x, f[x]), 0);
    regions[k] = Math.max(0, Math.min(100, Math.round(100 - fl * 2 - Math.max(0, p75(regPairs[k]) - 0.02) * 400)));
  }
  for (const k of Object.keys(FEAT)) lost += penalty(k, f[k]);
  const score = Math.max(0, Math.min(100, Math.round(100 - lost)));
  return { score, m: meshM, regions, f, g };
}

function lighting(src, g) {
  try {
    const cv = document.createElement('canvas'); const W = 200, H = Math.round(200 * src.height / src.width);
    cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, W, H);
    const s = W / src.width, r = Math.max(2, Math.round(g.iod * 0.12 * s));
    const lum = i => { const [px, py] = [Math.round(g.P[i][0] * s), Math.round(g.P[i][1] * s)]; const d = x.getImageData(Math.max(0, px - r), Math.max(0, py - r), 2 * r, 2 * r).data; let t = 0; for (let k = 0; k < d.length; k += 4) t += 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2]; return t / (d.length / 4); };
    const L = lum(280), R = lum(50);
    return { L, R, ratio: Math.min(L, R) / Math.max(L, R, 1) };
  } catch (e) { return null; }
}

function checks(res, w, h, g, light) {
  const out = [];
  const nf = res.faceLandmarks.length;
  out.push({ key: 'one', ok: nf === 1, label: nf === 1 ? 'One face found' : `${nf} faces found`, hint: 'Only one face should be in the photo.' });
  const P = g.P;
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const fw = Math.max(...xs) - Math.min(...xs), cx = (Math.max(...xs) + Math.min(...xs)) / 2 / w, cy = (Math.max(...ys) + Math.min(...ys)) / 2 / h;
  const size = fw / w;
  out.push({ key: 'size', ok: size > 0.35 && size < 0.8, label: 'Face size', hint: size <= 0.35 ? 'Move the phone closer.' : 'Move the phone a little farther away.' });
  out.push({ key: 'center', ok: Math.abs(cx - 0.5) < 0.15 && Math.abs(cy - 0.5) < 0.2, label: 'Face centered', hint: 'Center your face in the frame.' });
  const dR = len(sub(P[1], P[234])), dL = len(sub(P[1], P[454]));
  const turn = (dR - dL) / (dR + dL);       // + = turned toward the subject's left
  out.push({ key: 'yaw', ok: Math.abs(turn) < 0.06, label: 'Facing straight on', hint: turn > 0 ? 'Turn your head slightly to your right.' : 'Turn your head slightly to your left.', v: turn });
  const roll = deg(Math.atan2(P[263][1] - P[33][1], P[263][0] - P[33][0]));
  const rollN = Math.abs(roll) > 90 ? roll - Math.sign(roll) * 180 : roll;
  out.push({ key: 'roll', ok: Math.abs(rollN) < 4, label: 'Head level', hint: 'Keep your head level, not tilted to one side.', v: rollN });
  const ps = pose(res.facialTransformationMatrixes?.[0]);
  if (ps) out.push({ key: 'pitch', ok: Math.abs(ps.pitch) < 10, label: 'Chin level', hint: 'Hold the phone at eye level and keep your chin level.', v: ps.pitch });
  const b = bs(res);
  const smile = Math.max(b.mouthSmileLeft || 0, b.mouthSmileRight || 0), jaw = b.jawOpen || 0, blink = Math.max(b.eyeBlinkLeft || 0, b.eyeBlinkRight || 0), brow = b.browInnerUp || 0;
  out.push({ key: 'neutral', ok: smile < 0.3 && jaw < 0.12 && blink < 0.5 && brow < 0.4, label: 'Relaxed expression', hint: smile >= 0.3 ? 'Relax your smile.' : jaw >= 0.12 ? 'Close your lips gently.' : blink >= 0.5 ? 'Keep both eyes open.' : 'Relax your brows.' });
  if (light) out.push({ key: 'light', ok: light.ratio > 0.8, label: 'Even lighting', hint: 'One side of your face is darker. Face the light source.', v: light.ratio });
  out.push({ key: 'res', ok: g.iod > 60, label: 'Sharp enough', hint: 'Use a larger or closer photo.' });
  return out;
}

// ---------- model loading ----------
let landmarker = null, mode = 'IMAGE';
async function fetchProg(url, onBytes) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' ' + r.status);
  if (!r.body) { const b = new Uint8Array(await r.arrayBuffer()); onBytes(b.length); return b; }
  const rd = r.body.getReader(); const parts = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onBytes(value.length); }
  const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out;
}
async function load() {
  const total = 14936533 + 5011464; let got = 0;
  const tick = k => { got += k; $('prog').value = Math.min(1, got / total); $('progtxt').textContent = `Downloading the face model: ${(got / 1e6).toFixed(1)} of ${(total / 1e6).toFixed(1)} MB`; };
  const wasmUrl = base + 'wasm/vision_wasm_internal.wasm';
  const [, b64] = await Promise.all([fetchProg(wasmUrl, tick).catch(() => null), fetchProg(base + 'face_landmarker.b64.txt', tick)]);
  $('progtxt').textContent = 'Starting the face model…';
  const bin = atob(new TextDecoder().decode(b64)); const task = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) task[i] = bin.charCodeAt(i);
  landmarker = await FaceLandmarker.createFromOptions(
    { wasmLoaderPath: base + 'wasm/vision_wasm_internal.js', wasmBinaryPath: wasmUrl },
    { baseOptions: { modelAssetBuffer: task, delegate: 'CPU' }, runningMode: 'IMAGE', numFaces: 2, outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true });
}

// exposed for testing
window.__sym = { analyze, checks, lighting, pose, get landmarker() { return landmarker; } };

// ---------- UI ----------
const stage = $('stage'), video = $('video'), shot = $('shot'), msg = $('msg');
let current = null, stream = null, raf = 0;
const say = t => { msg.textContent = t; msg.classList.toggle('hide', !t); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function setReady() {
  $('loadbox').classList.add('hide');
  $('b-live').disabled = false;
  for (const id of ['b-take', 'b-pick']) $(id).removeAttribute('aria-disabled');
  say('Take a selfie, or use the live camera if your phone allows it.');
}
for (const id of ['b-take', 'b-pick']) {
  $(id).addEventListener('click', e => { if ($(id).hasAttribute('aria-disabled')) e.preventDefault(); });
  $(id).addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !$(id).hasAttribute('aria-disabled')) { e.preventDefault(); $(id === 'b-take' ? 'f-take' : 'f-pick').click(); } });
}

async function setMode(m) { if (mode !== m) { await landmarker.setOptions({ runningMode: m }); mode = m; } }

async function decode(file) {
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { bmp = await createImageBitmap(file); }
  const s = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
  const x = cv.getContext('2d');
  if ($('mirror').checked) { x.translate(cv.width, 0); x.scale(-1, 1); }
  x.drawImage(bmp, 0, 0, cv.width, cv.height);
  bmp.close?.();
  return cv;
}

async function onFile(e) {
  const file = e.target.files?.[0]; e.target.value = '';
  if (!file || !landmarker) return;
  stopLive();
  say('Measuring…');
  try {
    const cv = await decode(file);
    await setMode('IMAGE');
    const res = landmarker.detect(cv);
    finish(cv, res, steadyLandmarks(cv, res));
  } catch (err) { say('Could not read that photo. Try another one.'); console.error(err); }
}
$('f-take').addEventListener('change', onFile);
$('f-pick').addEventListener('change', onFile);

// One photo still gives slightly different points at different sizes. Measure it at several sizes, plus a few
// small shifts, and average, so the same photo gives the same score however the phone saved it.
function steadyLandmarks(cv, res) {
  const first = res.faceLandmarks?.[0]; if (!first) return first;
  const sets = [first];
  for (const [sc, dx, dy] of [[0.75, 0, 0], [0.56, 0, 0], [0.9, 7, 0], [0.9, 0, 7], [0.66, 5, 5]]) {
    const c = document.createElement('canvas'); c.width = Math.round(cv.width * sc) + dx; c.height = Math.round(cv.height * sc) + dy;
    const x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, c.width, c.height); x.drawImage(cv, dx, dy, c.width - dx, c.height - dy);
    const r = landmarker.detect(c).faceLandmarks?.[0]; if (!r) continue;
    // back to the full photo's 0..1 coordinates
    sets.push(r.map(p => ({ x: (p.x * c.width - dx) / (c.width - dx), y: (p.y * c.height - dy) / (c.height - dy), z: p.z * c.width / (c.width - dx) })));
  }
  const K = sets.length;
  return first.map((_, i) => ({ x: sets.reduce((t, f) => t + f[i].x, 0) / K, y: sets.reduce((t, f) => t + f[i].y, 0) / K, z: sets.reduce((t, f) => t + f[i].z, 0) / K }));
}

function finish(cv, res, lm) {
  if (!lm) { say('No face found. Try again with your whole face in the frame and good light.'); showStage(cv, null); return; }
  const a = analyze(lm, cv.width, cv.height);
  const light = lighting(cv, a.g);
  const ch = checks(res, cv.width, cv.height, a.g, light);
  current = { a, ch, cv, saved: false };
  showStage(cv, a);
  render(current);
}

function showStage(cv, a) {
  video.classList.add('hide');
  stage.querySelector('svg.guide').classList.add('hide');
  shot.classList.remove('hide');
  shot.style.objectFit = 'contain';
  shot.width = cv.width; shot.height = cv.height;
  let x = shot.getContext('2d');
  x.drawImage(cv, 0, 0);
  if (!a) return;
  // zoom onto the face: 3:4 box around it
  const xs = a.g.P.map(p => p[0]), ys = a.g.P.map(p => p[1]);
  const fx = (Math.min(...xs) + Math.max(...xs)) / 2, fy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const bw = Math.min(cv.width, (Math.max(...xs) - Math.min(...xs)) * 1.5), bh = Math.min(cv.height, bw * 4 / 3);
  const ox = Math.max(0, Math.min(cv.width - bw, fx - bw / 2)), oy = Math.max(0, Math.min(cv.height - bh, fy - bh / 2));
  mirrors(cv, a.g, ox, oy, bw, bh);
  shot.width = Math.round(bw); shot.height = Math.round(bh);
  x = shot.getContext('2d');
  x.translate(-ox, -oy);
  x.drawImage(cv, 0, 0);
  const { P, c, u, n, refl, iod } = a.g;
  const red = '#ff2d4a';
  // midline
  x.strokeStyle = red; x.lineWidth = Math.max(2, iod / 60); x.setLineDash([iod / 12, iod / 18]);
  const L = iod * 1.6; x.beginPath(); x.moveTo(c[0] - u[0] * L, c[1] - u[1] * L); x.lineTo(c[0] + u[0] * L, c[1] + u[1] * L); x.stroke(); x.setLineDash([]);
  const r = Math.max(1.5, iod / 90);
  // subject-left points (white) and mirrored subject-right points (red): gaps show asymmetry
  for (const [aI, bI] of PAIRS) {
    const p = P[aI], q = refl(P[bI]);
    x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fill();
    x.fillStyle = red; x.beginPath(); x.arc(q[0], q[1], r, 0, 7); x.fill();
  }
  say('');
}

// mirror composites: keep one half of the face and reflect it across the midline
function mirrors(cv, g, ox, oy, bw, bh) {
  const { c, n } = g, k = c[0] * n[0] + c[1] * n[1];
  const S = Math.min(1, 480 / bw);
  for (const [id, keep] of [['m-left', 1], ['m-right', -1]]) {
    const m = $(id); m.width = Math.round(bw * S); m.height = Math.round(bh * S);
    const x = m.getContext('2d');
    x.setTransform(S, 0, 0, S, -ox * S, -oy * S);
    x.drawImage(cv, 0, 0);
    // clip to the half we replace: points with (p - c)·n having the opposite sign of `keep`
    const far = 4 * Math.max(cv.width, cv.height), u = [-n[1], n[0]];
    const e = [c[0] - keep * n[0] * far, c[1] - keep * n[1] * far];
    x.save(); x.beginPath();
    x.moveTo(c[0] + u[0] * far, c[1] + u[1] * far); x.lineTo(c[0] - u[0] * far, c[1] - u[1] * far);
    x.lineTo(e[0] - u[0] * far, e[1] - u[1] * far); x.lineTo(e[0] + u[0] * far, e[1] + u[1] * far); x.closePath(); x.clip();
    // reflection across the line (p - c)·n = 0, composed with the view transform
    x.transform(1 - 2 * n[0] * n[0], -2 * n[0] * n[1], -2 * n[0] * n[1], 1 - 2 * n[1] * n[1], 2 * k * n[0], 2 * k * n[1]);
    x.drawImage(cv, 0, 0);
    x.restore();
  }
}

function describe(f) {
  const out = [];
  const L = v => v > 0 ? 'left' : 'right', R = v => v > 0 ? 'right' : 'left', A = Math.abs;
  const add = (k, text) => { const p = penalty(k, f[k]); if (p > 0) out.push([p, text]); };
  add('mouthTilt', `Your ${L(f.mouthTilt)} mouth corner sits higher than your ${R(f.mouthTilt)}, by ${A(f.mouthTilt)}% of eye width.`);
  add('mouthShift', `Your ${L(f.mouthShift)} mouth corner reaches farther from the center line, by ${A(f.mouthShift)}% of eye width.`);
  add('lipCenter', `The center of your lips sits ${A(f.lipCenter)}% of eye width toward your ${L(f.lipCenter)}.`);
  add('eyeHeight', `Your ${L(f.eyeHeight)} eye sits lower than your ${R(f.eyeHeight)}, by ${A(f.eyeHeight)}% of eye width.`);
  add('eyeOpen', `Your ${L(f.eyeOpen)} eye is open about ${A(f.eyeOpen)}% wider than your ${R(f.eyeOpen)}.`);
  add('brow', `Your ${L(f.brow)} brow sits higher above its eye, by ${A(f.brow)}% of eye width.`);
  add('nose', `Your ${L(f.nose)} nostril wing sits farther from the center line, by ${A(f.nose)}% of eye width.`);
  add('chin', `Your chin sits ${A(f.chin)}% of eye width toward your ${L(f.chin)}.`);
  add('cheek', `Your ${L(f.cheek)} cheek outline is wider, by ${A(f.cheek)}% of eye width.`);
  out.sort((p, q) => q[0] - p[0]);
  return out.length ? out.map(o => o[1]) : ['No single feature stands out. Left and right line up closely.'];
}

function render(cur) {
  const { a, ch } = cur;
  $('tips').classList.add('hide');
  $('result').classList.remove('hide');
  $('r-score').innerHTML = `${a.score}<small>/100</small>`;
  const worst = Object.entries(a.regions).sort((p, q) => p[1] - q[1])[0];
  $('r-head').textContent = `Least even: ${worst[0].toLowerCase()}`;
  $('r-sub').textContent = 'White dots are your left side; red dots are your right side mirrored across the red midline. Where they part, the sides differ.';
  const bad = ch.filter(c => !c.ok);
  const w = $('r-warn');
  if (bad.length) { w.classList.remove('hide'); w.textContent = `Less reliable: ${bad.map(b => b.hint).join(' ')} A retake will give a fairer score.`; } else w.classList.add('hide');
  $('r-bars').innerHTML = Object.entries(a.regions).map(([k, v]) => `<div class="bar${v < 85 ? ' low' : ''}"><span>${k}</span><div class="track"><div class="fill" style="width:${v}%"></div></div><b>${v}</b></div>`).join('');
  $('r-find').innerHTML = describe(a.f).map(t => `<li>${esc(t)}</li>`).join('');
  $('r-chk').innerHTML = ch.map(c => `<li class="chk ${c.ok ? 'ok' : 'bad'}"><span class="i">${c.ok ? '✓' : '!'}</span><span>${esc(c.label)}${c.ok ? '' : ' · ' + esc(c.hint)}</span></li>`).join('');
  $('b-save').disabled = false; $('b-save').textContent = 'Save to history';
  $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function reset() {
  current = null;
  $('result').classList.add('hide'); $('tips').classList.remove('hide');
  shot.classList.add('hide'); stage.querySelector('svg.guide').classList.remove('hide');
  say('Take a selfie, or use the live camera if your phone allows it.');
  stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
$('b-again').addEventListener('click', reset);

// ---------- live camera (works where the page may use the camera) ----------
function stopLive() { cancelAnimationFrame(raf); raf = 0; stream?.getTracks().forEach(t => t.stop()); stream = null; video.classList.add('hide'); }
$('b-live').addEventListener('click', async () => {
  if (stream) { stopLive(); reset(); $('b-live').textContent = 'Use live camera'; return; }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
  } catch (e) {
    say('This page cannot open the live camera here. Use "Take a selfie" instead.');
    $('b-live').disabled = true; return;
  }
  reset();
  video.srcObject = stream; video.classList.remove('hide'); await video.play();
  $('b-live').textContent = 'Stop live camera';
  await setMode('VIDEO');
  let good = 0, collecting = [], lastT = -1, frame = 0, light = null;
  const oval = $('oval');
  const loop = () => {
    if (!stream) return;
    const t = performance.now();
    if (video.readyState >= 2 && t !== lastT) {
      lastT = t; frame++;
      const res = landmarker.detectForVideo(video, t);
      const lm = res.faceLandmarks?.[0];
      if (!lm) { good = 0; collecting = []; say('Fit your face inside the oval.'); oval.style.color = ''; }
      else {
        const w = video.videoWidth, h = video.videoHeight;
        const g = analyze(lm, w, h).g;
        if (frame % 8 === 1) light = lighting(video, g);
        const ch = checks(res, w, h, g, light).filter(c => c.key !== 'res');
        const bad = ch.find(c => !c.ok);
        if (bad) {
          good = 0; collecting = []; oval.style.color = '';
          let hint = bad.hint;
          if (bad.key === 'center') { const xs = g.P.map(p => p[0]); const mx = 1 - (Math.max(...xs) + Math.min(...xs)) / 2 / w; hint = mx < 0.42 ? 'Move a little to your right.' : mx > 0.58 ? 'Move a little to your left.' : 'Move the phone up or down to center your face.'; }
          say(hint);
        } else {
          good++; oval.style.color = 'var(--ok)';
          if (good < 20) say('Hold still…');
          else {
            collecting.push(lm.map(p => ({ x: p.x, y: p.y, z: p.z })));
            say('Measuring…');
            if (collecting.length >= 10) {
              const K = collecting.length, avg = collecting[0].map((_, i) => ({ x: collecting.reduce((s, f) => s + f[i].x, 0) / K, y: collecting.reduce((s, f) => s + f[i].y, 0) / K, z: collecting.reduce((s, f) => s + f[i].z, 0) / K }));
              const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(video, 0, 0);
              stopLive(); $('b-live').textContent = 'Use live camera';
              finish(cv, res, avg);
              return;
            }
          }
        }
      }
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
});

// ---------- storage ----------
let db = null, uid = null;
const LS = 'sym.scans.v1';
const lsGet = () => { try { return JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) { return []; } };
const lsSet = v => { try { localStorage.setItem(LS, JSON.stringify(v)); } catch (e) {} };
let scans = lsGet();

(async () => {
  try {
    const d = await window.claude?.use?.('db'); const u = await window.claude?.use?.('user');
    if (!d || !u) return;
    const id = await u.id(); if (!id) return;
    db = d; uid = id;
    const snap = await db.collection('data/users/' + uid).get();
    if (snap.metadata?.fromCache && !snap.docs.length) return;
    const remote = snap.docs.map(s => s.data());
    const ids = new Set(remote.map(r => r.id));
    scans = remote.concat(scans.filter(s => !ids.has(s.id))).sort((p, q) => p.t - q.t);
    lsSet(scans); renderHist();
  } catch (e) { console.warn('db unavailable', e); }
})();

function thumb(cv, g) {
  try {
    const xs = g.P.map(p => p[0]), ys = g.P.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const s = Math.max(x1 - x0, y1 - y0) * 1.15, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const t = document.createElement('canvas'); t.width = t.height = 112;
    t.getContext('2d').drawImage(cv, cx - s / 2, cy - s / 2, s, s, 0, 0, 112, 112);
    return t.toDataURL('image/jpeg', 0.7);
  } catch (e) { return null; }
}

$('b-save').addEventListener('click', async () => {
  if (!current || current.saved) return;
  const { a, ch, cv } = current;
  const rec = { id: 's' + Date.now().toString(36), t: Date.now(), score: a.score, regions: a.regions, f: a.f, ok: ch.every(c => c.ok) };
  const th = thumb(cv, a.g);
  if (th) try { localStorage.setItem('sym.thumb.' + rec.id, th); } catch (e) {}
  scans.push(rec); lsSet(scans);
  current.saved = true; $('b-save').disabled = true; $('b-save').textContent = 'Saved';
  if (db) try { await db.doc('data/users/' + uid + '/' + rec.id).set(rec); } catch (e) { console.warn(e); }
  renderHist();
});

function renderHist() {
  const list = scans.slice().sort((p, q) => q.t - p.t);
  const recent = scans.slice(-30);
  $('h-trend').innerHTML = recent.map(s => `<span style="height:${Math.max(2, s.score)}%" title="${s.score}"></span>`).join('');
  $('h-note').textContent = list.length ? `${list.length} saved scan${list.length > 1 ? 's' : ''}. Latest bar in red. Scans marked "less reliable" had a photo check fail.` : 'No saved scans yet. Save a scan to start tracking.';
  $('h-list').innerHTML = list.map(s => {
    let th = null; try { th = localStorage.getItem('sym.thumb.' + s.id); } catch (e) {}
    const dt = new Date(s.t);
    const worst = Object.entries(s.regions || {}).sort((p, q) => p[1] - q[1])[0];
    return `<div class="hist">${th && th.startsWith('data:image/') ? `<img alt="" src="${esc(th)}">` : '<div class="ph"></div>'}<div><div>${esc(dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }))} · ${esc(dt.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }))}</div><div class="small mute">${worst ? 'Least even: ' + esc(worst[0].toLowerCase()) + ' ' + esc(worst[1]) : ''}${s.ok ? '' : ' · less reliable'}</div></div><div class="big">${esc(s.score)}</div></div>`;
  }).join('');
  $('b-clear').classList.toggle('hide', !list.length);
}
$('b-clear').addEventListener('click', () => $('h-confirm').classList.remove('hide'));
$('b-clear-no').addEventListener('click', () => $('h-confirm').classList.add('hide'));
$('b-clear-yes').addEventListener('click', async () => {
  const old = scans; scans = []; lsSet([]);
  for (const s of old) { try { localStorage.removeItem('sym.thumb.' + s.id); } catch (e) {} if (db) try { await db.doc('data/users/' + uid + '/' + s.id).delete(); } catch (e) {} }
  $('h-confirm').classList.add('hide'); renderHist();
});

function view(v) {
  $('v-scan').classList.toggle('hide', v !== 'scan'); $('v-hist').classList.toggle('hide', v !== 'hist');
  $('nav-scan').setAttribute('aria-current', v === 'scan'); $('nav-hist').setAttribute('aria-current', v === 'hist');
  if (v === 'hist') renderHist();
}
$('nav-scan').addEventListener('click', () => view('scan'));
$('nav-hist').addEventListener('click', () => view('hist'));
renderHist();

load().then(setReady).catch(err => { console.error(err); $('progtxt').textContent = 'The face model failed to load: ' + (err?.message || err); say('The face model could not start on this device.'); });
}
