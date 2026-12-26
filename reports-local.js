(() => {
  const $ = id => document.getElementById(id);
  const gameRunsKey = "mn-anonymous-run-reports-v1";

  function readReports(){
    try {
      const value=JSON.parse(localStorage.getItem(gameRunsKey)||"[]");
      return Array.isArray(value)?value.filter(item=>item?.schema==="mn-anonymous-run-v1"&&Array.isArray(item.tasks)):[];
    }catch{return [];}
  }
  function aggregate(reports,level="all"){
    const groups=new Map();
    reports.filter(report=>level==="all"||report.levelKey===level).forEach(report=>report.tasks.forEach(task=>{
      if(!task.attempts)return;
      const key=`${report.levelKey}-${task.placeId}`;
      if(!groups.has(key))groups.set(key,{levelKey:report.levelKey,level:report.level||report.levelKey,id:task.placeId,title:task.title,sessions:0,passed:0,firstTry:0,attempts:0,hints:0,solutions:0,seconds:0,solvedTimes:0});
      const group=groups.get(key);
      group.sessions++;group.attempts+=Number(task.attempts)||0;group.hints+=Number(task.hints)||0;group.solutions+=Number(task.solutions)||0;
      if(task.completed){group.passed++;if(task.attempts===1)group.firstTry++;}
      if(task.completed&&Number.isFinite(task.solveSeconds)){group.seconds+=task.solveSeconds;group.solvedTimes++;}
    }));
    return [...groups.values()].sort((a,b)=>a.level.localeCompare(b.level,"ru")||a.id-b.id);
  }
  function drawChart(groups){
    const canvas=$("taskChart"),width=Math.max(300,canvas.clientWidth),height=Math.max(230,Math.min(310,width*.28)),ratio=window.devicePixelRatio||1;
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);canvas.style.height=`${height}px`;
    const ctx=canvas.getContext("2d");ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
    const left=34,right=14,top=18,bottom=44,plotW=width-left-right,plotH=height-top-bottom;
    const max=Math.max(1,...groups.map(group=>group.sessions));
    ctx.font="12px Courier New";ctx.textBaseline="middle";
    for(let line=0;line<=4;line++){
      const y=top+plotH*line/4,value=Math.round(max*(4-line)/4);
      ctx.strokeStyle="#343a56";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(width-right,y);ctx.stroke();
      ctx.fillStyle="#aeb4ca";ctx.textAlign="right";ctx.fillText(String(value),left-7,y);
    }
    if(!groups.length){ctx.fillStyle="#aeb4ca";ctx.textAlign="center";ctx.fillText("Открой игру и разреши локальное сохранение результатов",width/2,height/2);return;}
    const slot=plotW/groups.length,barW=Math.min(19,Math.max(7,slot*.23));
    groups.forEach((group,index)=>{
      const center=left+slot*(index+.5),attemptH=group.sessions/max*plotH,passedH=group.passed/max*plotH;
      ctx.fillStyle="#ce8962";ctx.fillRect(center-barW-2,top+plotH-attemptH,barW,attemptH);
      ctx.fillStyle="#86ae8d";ctx.fillRect(center+2,top+plotH-passedH,barW,passedH);
      ctx.fillStyle="#c3c8d8";ctx.textAlign="center";ctx.fillText(String(group.id),center,height-bottom+17);
    });
    ctx.fillStyle="#aeb4ca";ctx.textAlign="center";ctx.fillText("Номер остановки",width/2,height-10);
  }
  function render(){
    const reports=readReports();
    $("dashboardStatusText").textContent=`Сессий: ${reports.length}`;
    $("runCount").textContent=reports.length;
    $("completedCount").textContent=reports.filter(report=>report.completed).length;
    $("attemptedTaskCount").textContent=reports.reduce((sum,report)=>sum+report.tasks.filter(task=>task.attempts>0).length,0);
    const level=$("chartLevel").value,groups=aggregate(reports,level),chartMap=new Map();
    groups.forEach(group=>{
      if(!chartMap.has(group.id))chartMap.set(group.id,{id:group.id,title:group.title,sessions:0,passed:0});
      const item=chartMap.get(group.id);item.sessions+=group.sessions;item.passed+=group.passed;
    });
    const chartGroups=[...chartMap.values()].sort((a,b)=>a.id-b.id);
    drawChart(chartGroups);
    $("chartSummary").textContent=chartGroups.length?"Столбцы показывают число игровых прохождений, где задачу начали решать и решили правильно.":"Пока нет сохранённых результатов для выбранного уровня.";
    const body=$("taskTableBody");body.replaceChildren();
    if(!groups.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=9;td.className="empty";td.textContent="Для этого уровня пока нет отчётов о решении задач.";tr.append(td);body.append(tr);return;}
    groups.forEach(group=>{
      const tr=document.createElement("tr"),values=[group.level,`${group.id}. ${group.title}`,group.sessions,group.passed,`${group.sessions?Math.round(group.firstTry/group.sessions*100):0}%`,(group.attempts/group.sessions).toFixed(1),(group.hints/group.sessions).toFixed(1),(group.solutions/group.sessions).toFixed(1),group.solvedTimes?(group.seconds/group.solvedTimes).toFixed(0):"—"];
      values.forEach(value=>{const td=document.createElement("td");td.textContent=String(value);tr.append(td);});body.append(tr);
    });
  }
  $("chartLevel").addEventListener("change",render);
  $("clearReportsButton").addEventListener("click",()=>{
    if(!window.confirm("Удалить из этого браузера все отчёты о прохождениях?"))return;
    [gameRunsKey,"mn-report-imported-runs-v1","mn-survey-responses","mn-report-imported-feedback-v1"].forEach(key=>localStorage.removeItem(key));
    $("dashboardStatus").textContent="Локальные отчёты очищены.";render();
  });
  window.addEventListener("resize",render);
  window.addEventListener("storage",event=>{if(event.key===gameRunsKey)render();});
  render();
})();
