"use client";
import { useState } from "react";
import Link from "next/link";
import UnitOne from "./UnitOne";
import LevelTest from "./LevelTest";
type Unit = {title:string;weight:string;topics:string[][];q:[string,string[],number,string];frq:string[]};
export default function Lesson({units,storageScope}:{units:Unit[];storageScope:string}) {
  const [view,setView]=useState("intro");
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const [checked,setChecked]=useState<Record<number,boolean>>({});
  const [drafts,setDrafts]=useState<Record<number,string>>({});
  const [solutions,setSolutions]=useState<Record<number,boolean>>({});
  const idx=Number(view); const active=Number.isInteger(idx)&&idx>=0&&idx<units.length;
  const codeStyle={whiteSpace:"pre-wrap" as const,overflowWrap:"anywhere" as const,background:"#eef2f7",color:"#172033",padding:"16px",borderRadius:"8px",lineHeight:1.6};
  const quiz=(u:Unit,i:number)=><article className="content-card" key={i}><h3>Unit {i+1} · MCQ</h3><p>{u.q[0]}</p>{u.q[1].map((o,j)=><label key={j} style={{display:"block",margin:"12px 0"}}><input type="radio" name={"mcq-"+i} checked={answers[i]===j} onChange={()=>{setAnswers(a=>({...a,[i]:j}));setChecked(c=>({...c,[i]:false}));}}/> {String.fromCharCode(65+j)}. {o}</label>)}<button className="secondary-button" disabled={answers[i]===undefined} onClick={()=>setChecked(c=>({...c,[i]:true}))}>정답 확인</button>{checked[i]&&<p role="status"><strong>{answers[i]===u.q[2]?"정답":"오답"} · 정답 {String.fromCharCode(65+u.q[2])}</strong><br/>{u.q[3]}</p>}</article>;
  const frq=(u:Unit,i:number)=><article className="content-card" key={i}><h3>Unit {i+1} · FRQ</h3><p>{u.frq[0]}</p><textarea aria-label={"Unit "+(i+1)+" Java answer"} rows={9} value={drafts[i]||""} onChange={e=>setDrafts(d=>({...d,[i]:e.target.value}))} placeholder="Write your Java code here..." style={{width:"100%",fontFamily:"monospace",padding:12,boxSizing:"border-box"}}/><button className="secondary-button" onClick={()=>setSolutions(s=>({...s,[i]:!s[i]}))}>{solutions[i]?"예시 답안 닫기":"예시 답안 확인"}</button>{solutions[i]&&<pre style={codeStyle}>{u.frq[1]}</pre>}<p>자가 점검: 메서드 선언, 조건 및 반복 범위, 반환값, 경계값을 확인하세요. 자동 채점은 제공하지 않습니다.</p></article>;
  return <section className="course-layout"><div className="course-hero"><span className="eyebrow">CERTIFICATIONS · AP CSA · 2027</span><h1>AP Computer Science A</h1><p>2025년 가을 개편 교육과정 · Java · Unit 1 영어·한국어 이론 / 영어 연습문제</p><Link href="/certifications">← 자격증</Link></div>
  <nav aria-label="AP CSA 학습 메뉴" style={{display:"flex",gap:8,flexWrap:"wrap",margin:"16px 0"}}>{[["intro","시험 안내"],...units.map((u,i)=>[String(i),"Unit "+(i+1)]),["mcq","MCQ"],["frq","FRQ"],["level","Level Test · 레벨 테스트"]].map(([k,label])=><button key={k} className={view===k?"primary-button":"secondary-button"} onClick={()=>setView(k)} aria-pressed={view===k}>{label}</button>)}<button className="secondary-button" onClick={()=>window.print()}>학습 자료 출력</button></nav>
  {view==="intro"&&<><article className="content-card"><h2>2027 AP CSA 시험 안내</h2><p>2027년 5월 12일 · 180분 · 객관식 42문항(55%), 서술형 4문항(45%). Java 기반 시험입니다.</p><p>본 자료는 자체 제작한 입문 요약 및 연습문제이며 공식 기출문제가 아닙니다. 공식 자료와 병행하세요.</p><p><a href="https://apcentral.collegeboard.org/courses/ap-computer-science-a" target="_blank" rel="noreferrer">College Board 공식 교육과정</a> · <a href="https://apcentral.collegeboard.org/courses/ap-computer-science-a/exam/past-exam-questions" target="_blank" rel="noreferrer">공식 기출 및 채점 기준</a></p></article><div className="content-grid">{units.map((u,i)=><button key={i} className="content-card" style={{textAlign:"left",cursor:"pointer"}} onClick={()=>setView(String(i))}><span className="content-number">Unit {i+1} · {u.weight}</span><h2>{u.title}</h2><p>핵심 이론 {u.topics.length}개 · Java 예제 · 연습문제</p></button>)}</div></>}
  {active&&idx===0&&<UnitOne/>}
  {active&&idx!==0&&<><h2>Unit {idx+1}. {units[idx].title} ({units[idx].weight})</h2><div style={{display:"grid",gap:12}}>{units[idx].topics.map(([t,d,c],j)=><article className="content-card" key={j}><h3>{j+1}. {t}</h3><p>{d}</p><pre style={codeStyle}>{c}</pre></article>)}</div>{quiz(units[idx],idx)}{frq(units[idx],idx)}</>}
  {view==="level"&&<LevelTest storageScope={storageScope}/>}{view==="mcq"&&units.map(quiz)}{view==="frq"&&units.map(frq)}
  </section>;
}
