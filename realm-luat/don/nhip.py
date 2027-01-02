"""Một mốc chạm chung cho dáng đánh, đạn, chuỗi chiêu, số sát thương và máu. Chỉ đổi thời điểm vẽ, không đổi sát thương hay luật gõ.
Chạy sau mọi bản sửa khác: ghep-suoi.py (bản thử) và dong-goi-chinh.py (game chính, sau va.py)."""
LAY=150 # quái lấy đà lâu thêm (ms) để nhìn kịp; mốc trừ máu của con chính giữ nguyên
def ap(t):
    def d(a,b):
        nonlocal t
        assert t.count(a)==1,(t.count(a),a[:90]);t=t.replace(a,b)
    # ---- nhân vật: tung đòn (đạn rời tay) lúc vung, trừ máu đúng lúc chạm
    d("if(now-(CAM.sw||-9e9)>285&&now-(CAM.cast||-9e9)>(ADUR[CAM.ck]||900)){CAM.sw=now;CAM.swn=(CAM.swn||0)+1}B.mq[0].at=now+IMPACT(S.cls);",
      "B.mq[0].at=now+IMPACT(S.cls);window.DON&&(DON.truoc=null);if((CAM.nhe||now-(CAM.sw||-9e9)>285)&&now-(CAM.cast||-9e9)>(ADUR[CAM.ck]||900)){CAM.sw=now;CAM.nhe=0;CAM.swn=(CAM.swn||0)+1;window.DON?.tung(now,B.mq[0].at)}setTimeout(()=>{if(view=='battle'&&B&&!DLG&&!MENU)flushHit()},IMPACT(S.cls)+1);")
    d("if(n-(CAM.sw||-9e9)>285&&n-(CAM.cast||-9e9)>(ADUR[CAM.ck]||900)){CAM.sw=n;","if(!CAM.bm&&n-(CAM.sw||-9e9)>285&&n-(CAM.cast||-9e9)>(ADUR[CAM.ck]||900)){CAM.sw=n;")
    d("CAM.HQ.push({t:n+(isMage(k)?Math.max(fl,310):fl),big:!!crit});return isMage(k)?Math.max(fl,310):fl}",
      "const fm=window.DON&&DON.on(k)?0:isMage(k)?Math.max(fl,310):fl;CAM.HQ.push({t:n+fm,big:!!crit});return fm}")
    # ---- quái: lấy đà dài hơn, lao tới đạt đỉnh đúng lúc trúng
    d("L=K[0]=='proj'?500:MFAR[K[0]]?330:220;",f"L={LAY}+(K[0]=='proj'?500:MFAR[K[0]]?330:220);")
    d("q.h=now+(K[0]=='proj'?500:MFAR[K[0]]?330:200)}",f"q.h=now+{LAY}+(K[0]=='proj'?500:MFAR[K[0]]?330:200)}}")
    d("(G.at||(G.at={}))[q.mi]=now;",f"(G.at||(G.at={{}}))[q.mi]=now+{LAY};")
    d("t:now+(MFAR[K[0]]?170:130)+j*85",f"t:now+{LAY}+(MFAR[K[0]]?170:130)+j*85")
    d("t:now+120+c*140",f"t:now+{LAY+120}+c*140")
    d("if(MFAR[K[0]]){if(mt&&G.at)delete G.at[mi];else CAM.ml=-9e9}",f"if(MFAR[K[0]]){{if(mt&&G.at)delete G.at[mi];else CAM.ml=-9e9}}else if(!mt)CAM.ml=now+{LAY}+50;")
    d("if(!MFAR[(MSK[m.name.replace('Tinh Anh ','')]||['hit'])[0]])CAM.ml=now-160","")
    d("if(l<1&&A0","if(l>=0&&l<1&&A0")
    # ---- boss: vùng đỏ hiện trước khi trúng, nằm yên một chỗ; vòng nhắc cũ tắt khi vùng đỏ đã hiện
    d("if(bp>=1){m.bt0=now;bossSkill()}","if(bp<1)window.BAOBOSS?.(m,now);if(bp>=1){m.bt0=now;bossSkill()}")
    d("if(bp>.78)[[0,.05]","if(B.m.bw);else if(bp>.78)[[0,.05]")
    d("window.DON?.dat(g,now,proj,eng,he);","window.DON?.dat(g,now,proj,eng,he);if(bt){window.BAONEN?.(g,now);window.NE&&NE.bui(g,CAM.A,now)}")
    d('"😡 CUỒNG BẠO": "😡 ENRAGED",','"😡 CUỒNG BẠO": "😡 ENRAGED", "Né!": "Dodge!",')
    # ---- quái bước theo quãng đường thật: báo vị trí cho bộ dáng
    a="en&&q.mh?q.mh[c]:null)";d(a,a[:-1]+",q,c,P,en)")
    a="en?CAM.rg:null,en?CAM.hit:null)";d(a,a[:-1]+",q,c,P,en)")
    # ---- quái to đứng trước che người: mờ dần con đang che, hết che thì rõ lại
    d("g.translate(X,Y-Math.max(hop,dodge));if(rot)g.rotate(rot);",
      "if(e.t==='mon'&&A&&bt&&!e.gr){const k=e.ci==null?'m':e.ci,F=e.q.mo||(e.q.mo={}),c=Y>A.y+A.h*.5&&Y-h*.9<A.y+A.h*.1&&Math.abs(X-A.x)<w*.38+A.s*.2,v=F[k]??1;F[k]=c?Math.max(.38,v-dt*.005):Math.min(1,v+dt*.004);g.globalAlpha=al*F[k]}g.translate(X,Y-Math.max(hop,dodge));if(rot)g.rotate(rot);")
    return t
