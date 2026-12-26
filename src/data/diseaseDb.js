export const DISEASE_DB = {
  pneumonia: {
    id: "pneumonia",
    label: "肺炎",
    labelEn: "Pneumonia",
    icon: "🫁",
    theme: {
      primary: "#c0392b",
      light: "#fff5f5",
      mid: "#fc8181",
      dark: "#822727",
      gradient: "linear-gradient(135deg, #c0392b, #e53e3e)"
    },
    reviewStatus: {
      reviewed: true,
      version: "1.2",
      label: "教育用確認済み",
      note: "肺炎について、正常生理・基礎医学から病態・症状・生活障害・看護診断候補までの流れを看護過程導入教材として確認済み。"
    },
    normalPhysiology: [
      "正常では、肺胞と毛細血管の間で酸素と二酸化炭素が効率よく交換され、全身の酸素化が保たれる。",
      "気道では、粘液・線毛運動・咳嗽反射により、異物や病原体を排出する防御機構が働いている。",
      "肺胞換気と肺血流のバランスが保たれることで、SpO₂や呼吸状態は安定する。",
      "感染防御と炎症反応は、本来は病原体を排除するために働くが、過剰になると発熱・倦怠感・食欲低下など全身症状につながる。"
    ],
    basicScienceBridge: {
      anatomyPhysiology: [
        "肺胞では、酸素と二酸化炭素のガス交換が行われ、全身の酸素化が保たれる。",
        "気道の線毛運動、粘液、咳嗽反射により、異物や病原体を排出する防御機構が働く。",
        "肺胞換気と肺血流のバランスにより、SpO₂や呼吸状態が安定する。"
      ],
      biochemistry: [
        "炎症反応ではサイトカインが産生され、発熱、倦怠感、食欲低下などの全身症状につながる。",
        "低酸素状態では細胞のATP産生が低下し、倦怠感、活動耐性低下、意識変化に関係する。",
        "発熱や摂取不良により脱水・電解質異常が起こりやすく、全身状態の悪化につながる。"
      ],
      pharmacology: [
        "抗菌薬は原因微生物の増殖抑制または殺菌を目的として使用される。",
        "酸素療法は低酸素血症を補正するが、SpO₂、呼吸数、意識状態、CO₂貯留リスクを観察する。",
        "去痰薬、気管支拡張薬、解熱薬は症状緩和に用いられ、喀痰排出、呼吸苦、発熱の変化を観察する。"
      ],
      nursingBridge: [
        "肺炎では、呼吸状態だけでなく、発熱、食欲、水分摂取、意識、ADL、睡眠を統合して観察する。",
        "咳嗽・喀痰は非効果的気道浄化、SpO₂低下や呼吸困難はガス交換障害の候補につながる。"
      ]
    },
    learningNotes: [
      "肺炎では、肺胞内の炎症や滲出液貯留によりガス交換が障害されるだけでなく、気道分泌物の増加により気道浄化の問題も生じる。",
      "発熱や炎症反応により、倦怠感、食欲不振、脱水、睡眠障害、ADL低下が起こりやすいため、呼吸状態だけでなく全身状態を観察する。",
      "高齢者では、発熱や咳嗽が目立たず、食欲低下、ADL低下、意識変容、せん妄、不穏などが前景に出ることがある。",
      "感染リスク状態を扱う場合は、肺炎そのものではなく、二次感染、感染拡大、再感染予防の観点として考える。",
      "表示される看護診断は学習用候補であり、実際の看護診断は患者の個別情報、検査値、治療方針、生活背景を統合して判断する。"
    ],
    causes: [
      { id: "pn_c1", text: "細菌・ウイルス感染（肺炎球菌・インフルエンザ等）" },
      { id: "pn_c2", text: "誤嚥（嚥下機能低下・意識障害）" },
      { id: "pn_c3", text: "免疫機能低下（高齢・化学療法・糖尿病）" },
      { id: "pn_c4", text: "医療関連感染（人工呼吸器関連肺炎）" },
    ],
    pathophysiology: [
      { id: "pn_p1", text: "肺胞内への炎症性滲出液貯留", causeIds: ["pn_c1","pn_c2"] },
      { id: "pn_p2", text: "肺胞壁の炎症・浮腫", causeIds: ["pn_c1","pn_c3"] },
      { id: "pn_p3", text: "換気血流比不均衡→ガス交換障害", causeIds: ["pn_p1","pn_p2"] },
      { id: "pn_p4", text: "気道分泌物増加・線毛運動低下", causeIds: ["pn_c1","pn_c4"] },
      { id: "pn_p5", text: "炎症性サイトカイン放出→全身炎症反応", causeIds: ["pn_p2"] },
    ],
    symptoms: [
      { id: "pn_s1", text: "発熱（38℃以上）・悪寒戦慄", pathoIds: ["pn_p5"] },
      { id: "pn_s2", text: "咳嗽・膿性喀痰（錆色痰）", pathoIds: ["pn_p4"] },
      { id: "pn_s3", text: "呼吸困難・頻呼吸（SpO₂低下）", pathoIds: ["pn_p3"] },
      { id: "pn_s4", text: "胸痛（吸気時増強・胸膜刺激症状）", pathoIds: ["pn_p2"] },
      { id: "pn_s5", text: "全身倦怠感・食欲不振", pathoIds: ["pn_p5"] },
      { id: "pn_s6", text: "意識障害・不穏（高齢者・重症例）", pathoIds: ["pn_p3","pn_p5"] },
      { id: "pn_s7", text: "脱水・電解質異常（発熱・摂取不良）", pathoIds: ["pn_p5"] },
    ],
    gordonPatterns: [
      { id: "pn_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "感染予防行動の不足、治療計画への理解・遵守が不十分", symptomIds: ["pn_s1","pn_s2"] },
      { id: "pn_g2", patternNo: 2, pattern: "栄養－代謝", description: "発熱・食欲不振による栄養摂取量減少、脱水・体重減少のリスク", symptomIds: ["pn_s1","pn_s5","pn_s7"] },
      { id: "pn_g3", patternNo: 4, pattern: "活動－運動", description: "呼吸困難・倦怠感による活動耐性低下、ADL全般の制限", symptomIds: ["pn_s3","pn_s5"] },
      { id: "pn_g4", patternNo: 5, pattern: "睡眠－休息", description: "咳嗽・発熱・呼吸苦による睡眠パターンの乱れ", symptomIds: ["pn_s1","pn_s2","pn_s3"] },
      { id: "pn_g5", patternNo: 6, pattern: "認知－知覚", description: "低酸素血症・発熱に伴う意識混濁・不穏・見当識障害", symptomIds: ["pn_s3","pn_s6"] },
    ],
    nandaDiagnoses: [
      {
        id: "pn_n1", code: "00032", label: "非効果的気道浄化", priority: "高",
        definition: "気道から分泌物または閉塞物を除去できない状態",
        gordonIds: ["pn_g3"], symptomIds: ["pn_s2","pn_s3"],
        noc: "呼吸状態：気道の開通性",
        nic: "気道管理、体位ドレナージ、吸引（口腔・気管）"
      },
      {
        id: "pn_n2", code: "00030", label: "ガス交換障害", priority: "高",
        definition: "肺胞毛細血管膜におけるガス（O₂・CO₂）交換の過剰または不足",
        gordonIds: ["pn_g3","pn_g5"], symptomIds: ["pn_s3","pn_s6"],
        noc: "呼吸状態：ガス交換",
        nic: "酸素療法、呼吸モニタリング、体位管理（ファーラー位）"
      },
      {
        id: "pn_n3", code: "00002", label: "栄養摂取消費バランス異常：必要量以下", priority: "中",
        definition: "代謝ニーズを満たすには不十分な栄養摂取量",
        gordonIds: ["pn_g2"], symptomIds: ["pn_s5","pn_s7"],
        noc: "栄養状態、体重：体格比",
        nic: "栄養管理、嚥下療法、口腔ケア"
      },
      {
        id: "pn_n4", code: "00198", label: "睡眠パターン混乱", priority: "中",
        definition: "時間制限された睡眠中断（90分以上の持続睡眠が困難）",
        gordonIds: ["pn_g4"], symptomIds: ["pn_s1","pn_s2"],
        noc: "睡眠",
        nic: "睡眠促進、環境管理（快適性）、鎮咳薬投与"
      },
      {
        id: "pn_n5", code: "00004", label: "感染リスク状態", priority: "高",
        definition: "病原微生物による侵襲を受けやすく、健康を損なうリスクがある状態",
        gordonIds: ["pn_g1"], symptomIds: ["pn_s1"],
        noc: "免疫状態、感染重症度",
        nic: "感染防止、手洗い指導、標準予防策（PPE使用）"
      },
    ],
  },

  heartFailure: {
    id: "heartFailure",
    label: "心不全",
    labelEn: "Heart Failure",
    icon: "🫀",
    theme: {
      primary: "#1565c0",
      light: "#ebf8ff",
      mid: "#63b3ed",
      dark: "#1a365d",
      gradient: "linear-gradient(135deg, #1565c0, #2b6cb0)"
    },
    reviewStatus: {
      reviewed: true,
      version: "1.2",
      label: "教育用確認済み",
      note: "心不全について、正常循環・基礎医学から病態・症状・生活障害・看護診断候補までの流れを看護過程導入教材として確認済み。"
    },
    normalPhysiology: [
      "正常では、心臓は前負荷・後負荷・収縮力・心拍数を調整し、全身の代謝需要に応じた心拍出量を維持している。",
      "左心系は肺から戻った血液を全身へ送り出し、肺静脈圧の上昇や肺うっ血を防いでいる。",
      "腎臓、RAAS、交感神経系は、血圧・循環血液量・水分電解質バランスを調節している。",
      "十分な心拍出量により、骨格筋や各臓器へ酸素・栄養が供給され、活動耐性や日常生活動作が保たれる。"
    ],
    basicScienceBridge: {
      anatomyPhysiology: [
        "心臓は前負荷・後負荷・収縮力・心拍数を調整し、全身の代謝需要に応じた心拍出量を維持する。",
        "左心系は肺から戻った血液を全身へ送り出し、肺静脈圧の上昇や肺うっ血を防いでいる。",
        "腎血流と循環血液量は、水分・電解質バランスと血圧維持に関係している。"
      ],
      biochemistry: [
        "RAASと交感神経系は血圧や循環血液量を維持する代償機構だが、過剰に働くと心負荷や体液貯留を悪化させる。",
        "Na・水分貯留により循環血液量が増加し、浮腫、体重増加、肺うっ血につながる。",
        "心筋や骨格筋への酸素供給不足はATP産生低下を招き、易疲労感や活動耐性低下に関係する。"
      ],
      pharmacology: [
        "利尿薬はNa・水分排泄を促進し、肺うっ血や浮腫を軽減する。尿量、体重、血圧、脱水、電解質異常を観察する。",
        "ACE阻害薬、ARB、ARNIはRAASを抑制し、心負荷を軽減する。血圧、腎機能、K値を観察する。",
        "β遮断薬は交感神経過活動を抑制し、長期的な心保護に働く。徐脈、血圧低下、倦怠感に注意する。",
        "SGLT2阻害薬は心不全予後改善薬としても用いられる。脱水、腎機能、尿路感染、血糖状態を観察する。"
      ],
      nursingBridge: [
        "急性増悪期では、呼吸困難、浮腫、体重増加、尿量減少を重視し、体液量過剰や心拍出量減少を考える。",
        "退院支援期では、服薬、塩分・水分管理、毎日の体重測定、増悪サインの理解を支援する。"
      ]
    },
    learningNotes: [
      "心不全では、心ポンプ機能低下により全身への血液供給が不足する一方で、肺や末梢に血液・体液がうっ滞する。",
      "肺うっ血は呼吸困難、起坐呼吸、夜間発作性呼吸困難に結びつき、体液貯留は浮腫、体重増加、尿量減少に結びつく。",
      "心不全患者では、呼吸状態だけでなく、体重変化、浮腫、尿量、食事摂取量、活動耐性、睡眠状態、不安の程度を総合的に観察する。",
      "慢性心不全では、服薬継続、塩分・水分管理、毎日の体重測定、増悪サインの早期発見が再入院予防に重要である。",
      "看護診断候補の優先順位は、急性増悪期か退院支援期かによって変わる。実際の看護診断は患者の状態、検査値、治療方針、生活背景を統合して判断する。"
    ],
    causes: [
      { id: "hf_c1", text: "虚血性心疾患（心筋梗塞・狭心症）" },
      { id: "hf_c2", text: "高血圧性心疾患（慢性圧負荷→心肥大）" },
      { id: "hf_c3", text: "弁膜症（僧帽弁・大動脈弁）" },
      { id: "hf_c4", text: "心筋症（拡張型・肥大型）" },
      { id: "hf_c5", text: "不整脈（心房細動・頻脈性不整脈）" },
    ],
    pathophysiology: [
      { id: "hf_p1", text: "心ポンプ機能低下→心拍出量減少（CO↓）", causeIds: ["hf_c1","hf_c2","hf_c3","hf_c4","hf_c5"] },
      { id: "hf_p2", text: "前負荷増大→肺静脈圧上昇→肺うっ血", causeIds: ["hf_p1","hf_c3"] },
      { id: "hf_p3", text: "RAAS・交感神経系の代償的亢進", causeIds: ["hf_p1"] },
      { id: "hf_p4", text: "Na・水分貯留→体液過剰・浮腫形成", causeIds: ["hf_p3"] },
      { id: "hf_p5", text: "末梢組織への酸素・栄養供給不足", causeIds: ["hf_p1"] },
    ],
    symptoms: [
      { id: "hf_s1", text: "労作時・安静時呼吸困難・起坐呼吸", pathoIds: ["hf_p2"] },
      { id: "hf_s2", text: "下腿浮腫・腹水・全身浮腫", pathoIds: ["hf_p4"] },
      { id: "hf_s3", text: "易疲労感・活動耐性の著明な低下", pathoIds: ["hf_p5"] },
      { id: "hf_s4", text: "夜間発作性呼吸困難（PND）", pathoIds: ["hf_p2"] },
      { id: "hf_s5", text: "体重増加（2kg/週以上）・尿量減少", pathoIds: ["hf_p4"] },
      { id: "hf_s6", text: "食欲不振・悪心（消化管うっ血）", pathoIds: ["hf_p2","hf_p4"] },
      { id: "hf_s7", text: "不安・抑うつ・予後への恐怖", pathoIds: ["hf_p5"] },
      { id: "hf_s8", text: "頻脈・動悸・四肢冷感・チアノーゼ", pathoIds: ["hf_p3"] },
    ],
    gordonPatterns: [
      { id: "hf_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "服薬・食事・体重管理など自己管理行動の不十分さ", symptomIds: ["hf_s5","hf_s8"] },
      { id: "hf_g2", patternNo: 2, pattern: "栄養－代謝", description: "消化管うっ血による食欲不振・悪心、浮腫・体重変動", symptomIds: ["hf_s2","hf_s5","hf_s6"] },
      { id: "hf_g3", patternNo: 4, pattern: "活動－運動", description: "心拍出量低下・呼吸困難による活動耐性低下（NYHA分類Ⅱ〜Ⅳ）", symptomIds: ["hf_s1","hf_s3","hf_s8"] },
      { id: "hf_g4", patternNo: 5, pattern: "睡眠－休息", description: "夜間発作性呼吸困難・起坐呼吸による睡眠障害", symptomIds: ["hf_s4"] },
      { id: "hf_g5", patternNo: 7, pattern: "自己知覚－自己概念", description: "慢性疾患・ADL制限・予後不安による不安・抑うつ", symptomIds: ["hf_s7"] },
    ],
    nandaDiagnoses: [
      {
        id: "hf_n1", code: "00029", label: "心拍出量減少", priority: "高",
        definition: "心臓が全身の代謝ニーズを満たすのに必要な血液量を駆出できない状態",
        gordonIds: ["hf_g1","hf_g3"], symptomIds: ["hf_s1","hf_s3","hf_s8"],
        noc: "心臓ポンプ効果",
        nic: "心臓ケア、循環促進、ヘモダイナミクスモニタリング"
      },
      {
        id: "hf_n2", code: "00026", label: "体液量過剰", priority: "高",
        definition: "等張性体液の貯留が増加し、循環血液量が過剰になった状態",
        gordonIds: ["hf_g2"], symptomIds: ["hf_s2","hf_s5"],
        noc: "体液バランス、電解質バランス",
        nic: "体液管理、利尿薬投与管理、IN/OUTバランス記録"
      },
      {
        id: "hf_n3", code: "00092", label: "活動耐性低下", priority: "高",
        definition: "日常生活に必要な活動を行うのに十分な生理的・心理的エネルギーが不足した状態",
        gordonIds: ["hf_g3","hf_g4"], symptomIds: ["hf_s1","hf_s3","hf_s4"],
        noc: "活動耐性",
        nic: "活動療法、エネルギー管理、漸増的運動プログラム"
      },
      {
        id: "hf_n4", code: "00146", label: "不安", priority: "中",
        definition: "原因不明の漠然とした不快感と自律神経系の反応を伴う状態",
        gordonIds: ["hf_g5"], symptomIds: ["hf_s7"],
        noc: "不安レベル、社会的相互作用スキル",
        nic: "不安軽減、心理的サポート、情報提供"
      },
      {
        id: "hf_n5", code: "00078", label: "非効果的自己健康管理", priority: "中",
        definition: "慢性疾患の治療計画を日常生活に組み込む能力が不十分な状態",
        gordonIds: ["hf_g1"], symptomIds: ["hf_s5","hf_s6"],
        noc: "コンプライアンス行動：処方された活動",
        nic: "患者教育（疾患管理）、自己管理支援"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🧠 脳梗塞
  // ─────────────────────────────────────────────
  cerebralInfarction: {
    id: "cerebralInfarction",
    label: "脳梗塞",
    labelEn: "Cerebral Infarction",
    icon: "🧠",
    theme: {
      primary: "#6b46c1",
      light: "#faf5ff",
      mid: "#b794f4",
      dark: "#44337a",
      gradient: "linear-gradient(135deg, #6b46c1, #805ad5)"
    },
    reviewStatus: {
      reviewed: true,
      version: "1.2",
      label: "教育用確認済み",
      note: "脳梗塞について、正常神経機能・基礎医学から病態・症状・生活障害・看護診断候補までの流れを看護過程導入教材として確認済み。"
    },
    normalPhysiology: [
      "正常では、脳血流により神経細胞へ酸素とグルコースが供給され、意識・運動・感覚・認知機能が維持される。",
      "運動野と錐体路は、上下肢の随意運動や姿勢保持を調整し、移動やセルフケアを支えている。",
      "言語中枢と関連する神経ネットワークは、理解・発語・意思表示を支え、患者のニーズ表出に関わる。",
      "嚥下に関わる脳幹・皮質ネットワークは、食塊を安全に飲み込み、誤嚥を防ぐために働いている。",
      "脳循環の自動調節や側副血行は、脳組織への血流を保ち、神経機能の急激な破綻を防ぐ役割をもつ。"
    ],
    basicScienceBridge: {
      anatomyPhysiology: [
        "脳血流により神経細胞へ酸素とグルコースが供給され、意識、運動、感覚、認知機能が維持される。",
        "運動野と錐体路は上下肢の随意運動や姿勢保持を調整し、移動やセルフケアを支える。",
        "言語中枢と関連ネットワークは理解、発語、意思表示を支え、患者のニーズ表出に関わる。",
        "嚥下には大脳皮質、脳幹、末梢神経、筋が関与し、安全な食事摂取と誤嚥防止に働く。"
      ],
      biochemistry: [
        "脳虚血では酸素とグルコース供給が途絶え、ATP産生が低下して神経細胞障害が進む。",
        "ATP枯渇によりイオンポンプが破綻し、細胞浮腫や脳浮腫、頭蓋内圧亢進につながる。",
        "グルタミン酸毒性、Ca流入、酸化ストレスは神経細胞障害を悪化させる要因となる。"
      ],
      pharmacology: [
        "抗血小板薬は血栓形成を抑制し、非心原性脳梗塞の再発予防に用いられる。出血傾向を観察する。",
        "抗凝固薬は心房細動など心原性脳塞栓症の再発予防に用いられる。出血、転倒、服薬管理に注意する。",
        "血栓溶解療法は急性期の血流再開を目的とする。発症時刻確認と出血性合併症の観察が重要である。",
        "降圧薬や脂質異常症治療薬は再発予防に重要であり、服薬継続と生活習慣改善を支援する。"
      ],
      nursingBridge: [
        "急性期では、意識、嚥下、安全管理、転倒転落、合併症予防を重視する。",
        "回復期では、ADL、リハビリ、コミュニケーション、再発予防、退院後生活を重視する。"
      ]
    },
    learningNotes: [
      "脳梗塞では、脳血管閉塞により神経細胞が障害され、片麻痺、嚥下障害、言語障害、意識障害などが生じる。",
      "脳梗塞の看護では、神経症状だけでなく、食事、排泄、移動、意思疎通、心理面、家族支援への影響を含めてアセスメントする。",
      "嚥下障害は、誤嚥性肺炎、窒息、低栄養、脱水につながるため、食事開始前後の重要な観察項目である。",
      "転倒転落リスクは、片麻痺だけでなく、意識障害、注意障害、排泄行動、環境、薬剤の影響も含めて判断する。",
      "絶望感は、患者の発言、表情、リハビリ意欲、将来への見通しなどを総合して慎重に判断する候補である。",
      "急性期では意識・嚥下・安全管理・合併症予防を重視し、回復期ではADL、リハビリ、再発予防、退院後生活を重視する。",
      "表示される看護診断は学習用候補であり、実際の看護診断は患者の個別情報、検査値、治療方針、生活背景を統合して判断する。"
    ],
    causes: [
      { id: "ci_c1", text: "脳血栓症（アテローム硬化・ラクナ梗塞）" },
      { id: "ci_c2", text: "脳塞栓症（心房細動・心臓弁膜症由来の血栓）" },
      { id: "ci_c3", text: "高血圧・脂質異常症・糖尿病（危険因子）" },
      { id: "ci_c4", text: "喫煙・肥満・運動不足（生活習慣）" },
    ],
    pathophysiology: [
      { id: "ci_p1", text: "脳血管閉塞→脳血流途絶→虚血コア形成", causeIds: ["ci_c1","ci_c2"] },
      { id: "ci_p2", text: "ペナンブラ領域（可逆的虚血）→梗塞拡大", causeIds: ["ci_p1"] },
      { id: "ci_p3", text: "神経細胞壊死→局所神経機能脱落", causeIds: ["ci_p1","ci_p2"] },
      { id: "ci_p4", text: "脳浮腫・頭蓋内圧亢進", causeIds: ["ci_p2","ci_p3"] },
      { id: "ci_p5", text: "嚥下中枢・呼吸中枢障害（延髄梗塞）", causeIds: ["ci_p3"] },
    ],
    symptoms: [
      { id: "ci_s1", text: "片麻痺・運動障害（上下肢の筋力低下）", pathoIds: ["ci_p3"] },
      { id: "ci_s2", text: "構音障害・失語症（言語機能障害）", pathoIds: ["ci_p3"] },
      { id: "ci_s3", text: "嚥下障害・誤嚥リスク", pathoIds: ["ci_p5"] },
      { id: "ci_s4", text: "意識障害・見当識障害", pathoIds: ["ci_p3","ci_p4"] },
      { id: "ci_s5", text: "頭痛・悪心・嘔吐（頭蓋内圧亢進）", pathoIds: ["ci_p4"] },
      { id: "ci_s6", text: "排泄障害（尿失禁・排便コントロール障害）", pathoIds: ["ci_p3"] },
      { id: "ci_s7", text: "感情障害・抑うつ・病態失認", pathoIds: ["ci_p3"] },
      { id: "ci_s8", text: "ADL全般の著明な低下・廃用症候群リスク", pathoIds: ["ci_p3","ci_p4"] },
    ],
    gordonPatterns: [
      { id: "ci_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "再発予防のための危険因子管理、服薬継続の重要性の理解不足", symptomIds: ["ci_s1","ci_s2"] },
      { id: "ci_g2", patternNo: 2, pattern: "栄養－代謝", description: "嚥下障害による誤嚥・低栄養リスク、水分摂取不足", symptomIds: ["ci_s3","ci_s4"] },
      { id: "ci_g3", patternNo: 4, pattern: "活動－運動", description: "片麻痺・運動障害による移動・ADL全般の障害、廃用症候群", symptomIds: ["ci_s1","ci_s8"] },
      { id: "ci_g4", patternNo: 3, pattern: "排泄", description: "神経因性膀胱による尿失禁、便秘・排便コントロール障害", symptomIds: ["ci_s6"] },
      { id: "ci_g5", patternNo: 7, pattern: "自己知覚－自己概念", description: "後遺障害・ボディイメージ変容による抑うつ・自己効力感低下", symptomIds: ["ci_s7","ci_s8"] },
      { id: "ci_g6", patternNo: 6, pattern: "認知－知覚", description: "失語・構音障害・意識障害による認知・コミュニケーション機能低下", symptomIds: ["ci_s2","ci_s4"] },
    ],
    nandaDiagnoses: [
      {
        id: "ci_n1", code: "00085", label: "身体可動性障害", priority: "高",
        definition: "身体または四肢の随意的・意図的な動きが制限されている状態",
        gordonIds: ["ci_g3"], symptomIds: ["ci_s1","ci_s8"],
        noc: "可動性、歩行",
        nic: "運動療法（関節可動域・筋力強化）、体位管理、理学療法との連携"
      },
      {
        id: "ci_n2", code: "00103", label: "嚥下障害", priority: "高",
        definition: "口腔・咽頭・食道の嚥下機構の機能が異常な状態",
        gordonIds: ["ci_g2"], symptomIds: ["ci_s3"],
        noc: "嚥下状態",
        nic: "嚥下療法、食事体位管理（30〜60°ギャッジアップ）、誤嚥予防"
      },
      {
        id: "ci_n3", code: "00011", label: "便秘", priority: "中",
        definition: "正常な排便頻度からの減少を伴う、腸内容物の通過が困難または不完全な状態",
        gordonIds: ["ci_g4"], symptomIds: ["ci_s6"],
        noc: "排便コントロール",
        nic: "排便管理、水分・食物繊維摂取促進、腹部マッサージ"
      },
      {
        id: "ci_n4", code: "00051", label: "言語的コミュニケーション障害", priority: "高",
        definition: "思考・感情・ニーズを表現したり、他者のメッセージを理解する能力が低下または欠如した状態",
        gordonIds: ["ci_g6"], symptomIds: ["ci_s2","ci_s4"],
        noc: "コミュニケーション：表出",
        nic: "コミュニケーション強化（言語療法士との連携）、代替手段の活用"
      },
      {
        id: "ci_n5", code: "00304", label: "転倒転落リスク状態", priority: "高",
        definition: "転倒・転落事故が起こりやすく、身体的危害を引き起こすリスクがある状態",
        gordonIds: ["ci_g3"], symptomIds: ["ci_s1","ci_s4","ci_s8"],
        noc: "転倒転落リスク抑制",
        nic: "転倒予防、環境整備、離床センサー設置、患者・家族教育"
      },
      {
        id: "ci_n6", code: "00124", label: "絶望感", priority: "中",
        definition: "自分自身のために可能な選択肢が限られているか、または存在しないと認識し、自分のエネルギーを自分の利益のために動員できない状態",
        gordonIds: ["ci_g5"], symptomIds: ["ci_s7"],
        noc: "希望、抑うつレベル",
        nic: "希望の育成、情緒的サポート、リハビリテーション動機づけ"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🩸 糖尿病
  // ─────────────────────────────────────────────
  diabetes: {
    id: "diabetes",
    label: "糖尿病",
    labelEn: "Diabetes Mellitus",
    icon: "🩸",
    theme: {
      primary: "#d97706",
      light: "#fffbeb",
      mid: "#fbbf24",
      dark: "#78350f",
      gradient: "linear-gradient(135deg, #d97706, #b45309)"
    },
    causes: [
      { id: "dm_c1", text: "インスリン分泌不全（膵β細胞機能低下）" },
      { id: "dm_c2", text: "インスリン抵抗性（肥満・内臓脂肪蓄積）" },
      { id: "dm_c3", text: "遺伝的素因・家族歴" },
      { id: "dm_c4", text: "生活習慣（過食・高脂肪食・運動不足・ストレス）" },
    ],
    pathophysiology: [
      { id: "dm_p1", text: "慢性高血糖状態（空腹時≥126mg/dL）", causeIds: ["dm_c1","dm_c2"] },
      { id: "dm_p2", text: "終末糖化産物（AGEs）蓄積→血管内皮障害", causeIds: ["dm_p1"] },
      { id: "dm_p3", text: "細小血管障害（網膜症・腎症・神経障害）", causeIds: ["dm_p2"] },
      { id: "dm_p4", text: "大血管障害（動脈硬化→心筋梗塞・脳梗塞）", causeIds: ["dm_p2"] },
      { id: "dm_p5", text: "免疫機能低下→易感染性", causeIds: ["dm_p1"] },
      { id: "dm_p6", text: "浸透圧利尿→脱水・電解質異常", causeIds: ["dm_p1"] },
    ],
    symptoms: [
      { id: "dm_s1", text: "口渇・多飲・多尿（浸透圧利尿）", pathoIds: ["dm_p6"] },
      { id: "dm_s2", text: "体重減少・倦怠感・易疲労感", pathoIds: ["dm_p1"] },
      { id: "dm_s3", text: "視力障害・飛蚊症（糖尿病網膜症）", pathoIds: ["dm_p3"] },
      { id: "dm_s4", text: "浮腫・蛋白尿・腎機能低下（糖尿病腎症）", pathoIds: ["dm_p3"] },
      { id: "dm_s5", text: "しびれ・疼痛・感覚鈍麻（糖尿病神経障害）", pathoIds: ["dm_p3"] },
      { id: "dm_s6", text: "創傷治癒遅延・足潰瘍・壊疽リスク", pathoIds: ["dm_p3","dm_p5"] },
      { id: "dm_s7", text: "低血糖症状（冷汗・動悸・意識障害）", pathoIds: ["dm_p1"] },
      { id: "dm_s8", text: "感染症への罹患しやすさ（皮膚・尿路・口腔）", pathoIds: ["dm_p5"] },
    ],
    gordonPatterns: [
      { id: "dm_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "血糖自己測定・服薬・食事・運動の自己管理が複雑で不十分になりやすい", symptomIds: ["dm_s1","dm_s2","dm_s7"] },
      { id: "dm_g2", patternNo: 2, pattern: "栄養－代謝", description: "食事療法（カロリー制限・糖質管理）の実践困難、体重管理の問題", symptomIds: ["dm_s1","dm_s2","dm_s6"] },
      { id: "dm_g3", patternNo: 4, pattern: "活動－運動", description: "しびれ・疼痛・倦怠感による運動療法継続の困難、足病変による活動制限", symptomIds: ["dm_s2","dm_s5","dm_s6"] },
      { id: "dm_g4", patternNo: 6, pattern: "認知－知覚", description: "神経障害による疼痛・しびれ、低血糖時の意識障害・認知機能低下", symptomIds: ["dm_s5","dm_s7"] },
      { id: "dm_g5", patternNo: 1, pattern: "健康知覚－健康管理（合併症予防）", description: "3大合併症・大血管障害の予防のためのフットケア・受診行動の必要性", symptomIds: ["dm_s3","dm_s4","dm_s6","dm_s8"] },
    ],
    nandaDiagnoses: [
      {
        id: "dm_n1", code: "00179", label: "不安定血糖値リスク状態", priority: "高",
        definition: "血糖値が正常範囲から逸脱するリスクがあり、健康を損なうおそれがある状態",
        gordonIds: ["dm_g1"], symptomIds: ["dm_s1","dm_s7"],
        noc: "血糖値コントロール",
        nic: "血糖値管理、低血糖管理、インスリン投与管理"
      },
      {
        id: "dm_n2", code: "00078", label: "非効果的自己健康管理", priority: "高",
        definition: "慢性疾患の治療計画（食事・運動・服薬・血糖測定）を日常生活に組み込む能力が不十分な状態",
        gordonIds: ["dm_g1","dm_g2"], symptomIds: ["dm_s1","dm_s2"],
        noc: "糖尿病自己管理",
        nic: "自己管理支援、患者教育（糖尿病管理）、目標設定"
      },
      {
        id: "dm_n3", code: "00047", label: "皮膚統合性障害リスク状態", priority: "高",
        definition: "皮膚が損傷しやすく、健康を損なうおそれがある状態",
        gordonIds: ["dm_g3","dm_g5"], symptomIds: ["dm_s5","dm_s6"],
        noc: "皮膚統合性：損傷なし",
        nic: "フットケア、皮膚観察、創傷管理、適切な履物の選択指導"
      },
      {
        id: "dm_n4", code: "00004", label: "感染リスク状態", priority: "中",
        definition: "病原微生物による侵襲を受けやすく、健康を損なうリスクがある状態",
        gordonIds: ["dm_g5"], symptomIds: ["dm_s8"],
        noc: "免疫状態、感染重症度",
        nic: "感染防止、口腔ケア、尿路感染予防、皮膚清潔保持"
      },
      {
        id: "dm_n5", code: "00133", label: "慢性疼痛", priority: "中",
        definition: "6ヵ月以上続く不快な感覚・情動体験で、組織損傷を伴うまたは伴わない状態",
        gordonIds: ["dm_g4"], symptomIds: ["dm_s5"],
        noc: "疼痛コントロール、安楽状態",
        nic: "疼痛管理、薬物療法管理（神経障害性疼痛薬）、温罨法"
      },
      {
        id: "dm_n6", code: "00126", label: "知識不足", priority: "中",
        definition: "特定のトピックに関連した認知情報が欠如または不足している状態",
        gordonIds: ["dm_g1","dm_g5"], symptomIds: ["dm_s3","dm_s4","dm_s6"],
        noc: "疾患プロセスの知識",
        nic: "患者教育（合併症予防・フットケア・眼科受診）"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 💨 COPD（慢性閉塞性肺疾患）
  // ─────────────────────────────────────────────
  copd: {
    id: "copd",
    label: "COPD",
    labelEn: "Chronic Obstructive Pulmonary Disease",
    icon: "💨",
    theme: {
      primary: "#0891b2",
      light: "#ecfeff",
      mid: "#67e8f9",
      dark: "#164e63",
      gradient: "linear-gradient(135deg, #0891b2, #0e7490)"
    },
    causes: [
      { id: "co_c1", text: "長期喫煙（最大危険因子・累積喫煙量）" },
      { id: "co_c2", text: "大気汚染・職業性粉塵・化学物質曝露" },
      { id: "co_c3", text: "α1-アンチトリプシン欠乏症（遺伝的素因）" },
      { id: "co_c4", text: "気道感染の反復・気道過敏性" },
    ],
    pathophysiology: [
      { id: "co_p1", text: "気道炎症→気道壁肥厚・粘液分泌亢進", causeIds: ["co_c1","co_c2"] },
      { id: "co_p2", text: "肺胞壁破壊→肺気腫→残気量増大（エアトラッピング）", causeIds: ["co_c1","co_c3"] },
      { id: "co_p3", text: "閉塞性換気障害（FEV₁/FVC＜70%）→呼気困難", causeIds: ["co_p1","co_p2"] },
      { id: "co_p4", text: "低酸素血症・高CO₂血症（Ⅱ型呼吸不全）", causeIds: ["co_p3"] },
      { id: "co_p5", text: "肺性心・右心不全（慢性低酸素→肺高血圧）", causeIds: ["co_p4"] },
    ],
    symptoms: [
      { id: "co_s1", text: "慢性咳嗽・喀痰（毎日3ヵ月以上×2年以上）", pathoIds: ["co_p1"] },
      { id: "co_s2", text: "労作時呼吸困難・息切れ（MRC分類Ⅱ〜Ⅳ）", pathoIds: ["co_p3"] },
      { id: "co_s3", text: "樽状胸・呼気延長・口すぼめ呼吸", pathoIds: ["co_p2","co_p3"] },
      { id: "co_s4", text: "チアノーゼ・SpO₂低下・低酸素血症", pathoIds: ["co_p4"] },
      { id: "co_s5", text: "活動耐性低下・日常生活動作の制限", pathoIds: ["co_p3","co_p4"] },
      { id: "co_s6", text: "体重減少・低栄養（呼吸仕事量増大）", pathoIds: ["co_p3"] },
      { id: "co_s7", text: "急性増悪（感染契機・急激な呼吸機能低下）", pathoIds: ["co_p1","co_p4"] },
      { id: "co_s8", text: "不安・抑うつ・社会的孤立", pathoIds: ["co_p4","co_p5"] },
    ],
    gordonPatterns: [
      { id: "co_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "禁煙継続・吸入薬使用・増悪時の早期受診行動の自己管理", symptomIds: ["co_s1","co_s7"] },
      { id: "co_g2", patternNo: 2, pattern: "栄養－代謝", description: "呼吸仕事量増大による消費カロリー増加、食欲不振・低栄養リスク", symptomIds: ["co_s6"] },
      { id: "co_g3", patternNo: 4, pattern: "活動－運動", description: "呼吸困難・息切れによる活動耐性低下、ADL・QOLの著明な低下", symptomIds: ["co_s2","co_s5"] },
      { id: "co_g4", patternNo: 5, pattern: "睡眠－休息", description: "夜間低酸素血症・咳嗽・呼吸困難による睡眠障害", symptomIds: ["co_s1","co_s4"] },
      { id: "co_g5", patternNo: 7, pattern: "自己知覚－自己概念", description: "慢性疾患・活動制限・酸素療法による不安・抑うつ・社会的孤立", symptomIds: ["co_s8"] },
    ],
    nandaDiagnoses: [
      {
        id: "co_n1", code: "00032", label: "非効果的気道浄化", priority: "高",
        definition: "気道から分泌物または閉塞物を除去できない状態",
        gordonIds: ["co_g3"], symptomIds: ["co_s1","co_s2"],
        noc: "呼吸状態：気道の開通性",
        nic: "気道管理、体位ドレナージ、吸入療法（気管支拡張薬）管理"
      },
      {
        id: "co_n2", code: "00030", label: "ガス交換障害", priority: "高",
        definition: "肺胞毛細血管膜におけるO₂・CO₂交換の過剰または不足",
        gordonIds: ["co_g3","co_g4"], symptomIds: ["co_s4","co_s2"],
        noc: "呼吸状態：ガス交換",
        nic: "酸素療法（低流量）、呼吸モニタリング、口すぼめ呼吸指導"
      },
      {
        id: "co_n3", code: "00092", label: "活動耐性低下", priority: "高",
        definition: "日常生活に必要な活動を行うのに十分な生理的・心理的エネルギーが不足した状態",
        gordonIds: ["co_g3"], symptomIds: ["co_s2","co_s5"],
        noc: "活動耐性",
        nic: "活動療法、エネルギー管理、呼吸リハビリテーション（歩行訓練）"
      },
      {
        id: "co_n4", code: "00002", label: "栄養摂取消費バランス異常：必要量以下", priority: "中",
        definition: "代謝ニーズを満たすには不十分な栄養摂取量",
        gordonIds: ["co_g2"], symptomIds: ["co_s6"],
        noc: "栄養状態",
        nic: "栄養管理、高カロリー食提供、食事姿勢管理（前傾姿勢）"
      },
      {
        id: "co_n5", code: "00146", label: "不安", priority: "中",
        definition: "原因不明の漠然とした不快感と自律神経系の反応を伴う状態",
        gordonIds: ["co_g5"], symptomIds: ["co_s8"],
        noc: "不安レベル",
        nic: "不安軽減、心理的サポート、呼吸コントロール技法の指導"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🦴 大腿骨頸部骨折
  // ─────────────────────────────────────────────
  hipFracture: {
    id: "hipFracture",
    label: "大腿骨頸部骨折",
    labelEn: "Hip Fracture",
    icon: "🦴",
    theme: {
      primary: "#7c3aed",
      light: "#f5f3ff",
      mid: "#c4b5fd",
      dark: "#4c1d95",
      gradient: "linear-gradient(135deg, #7c3aed, #6d28d9)"
    },
    causes: [
      { id: "hf2_c1", text: "転倒（高齢者・骨粗鬆症・筋力低下）" },
      { id: "hf2_c2", text: "骨粗鬆症（加齢・エストロゲン低下・カルシウム不足）" },
      { id: "hf2_c3", text: "環境因子（段差・滑り・照明不足）" },
      { id: "hf2_c4", text: "薬剤性（睡眠薬・降圧薬によるふらつき）" },
    ],
    pathophysiology: [
      { id: "hf2_p1", text: "大腿骨頸部への外力→骨折（内側・外側骨折）", causeIds: ["hf2_c1","hf2_c2"] },
      { id: "hf2_p2", text: "骨折部の疼痛・出血→炎症反応", causeIds: ["hf2_p1"] },
      { id: "hf2_p3", text: "荷重不能・安静臥床→廃用症候群進行", causeIds: ["hf2_p1","hf2_p2"] },
      { id: "hf2_p4", text: "深部静脈血栓症（DVT）・肺塞栓リスク", causeIds: ["hf2_p3"] },
      { id: "hf2_p5", text: "術後侵襲→せん妄・認知機能低下リスク", causeIds: ["hf2_p2","hf2_p3"] },
    ],
    symptoms: [
      { id: "hf2_s1", text: "強い股関節痛・患肢の外旋・短縮変形", pathoIds: ["hf2_p2"] },
      { id: "hf2_s2", text: "歩行不能・起立不能（ADL全介助）", pathoIds: ["hf2_p1","hf2_p2"] },
      { id: "hf2_s3", text: "廃用症候群（筋萎縮・関節拘縮・体力低下）", pathoIds: ["hf2_p3"] },
      { id: "hf2_s4", text: "深部静脈血栓症（下肢腫脹・疼痛）", pathoIds: ["hf2_p4"] },
      { id: "hf2_s5", text: "術後せん妄・認知機能低下", pathoIds: ["hf2_p5"] },
      { id: "hf2_s6", text: "褥瘡リスク（安静臥床・低栄養）", pathoIds: ["hf2_p3"] },
      { id: "hf2_s7", text: "排泄障害（疼痛・安静による自立排泄困難）", pathoIds: ["hf2_p2","hf2_p3"] },
      { id: "hf2_s8", text: "不安・抑うつ・再骨折への恐怖", pathoIds: ["hf2_p3","hf2_p5"] },
    ],
    gordonPatterns: [
      { id: "hf2_g1", patternNo: 4, pattern: "活動－運動", description: "骨折・術後疼痛・廃用症候群による移動・ADL障害、リハビリテーションの必要性", symptomIds: ["hf2_s1","hf2_s2","hf2_s3"] },
      { id: "hf2_g2", patternNo: 3, pattern: "排泄", description: "安静・疼痛によるトイレへの移動困難、排泄パターンの変調", symptomIds: ["hf2_s7"] },
      { id: "hf2_g3", patternNo: 2, pattern: "栄養－代謝", description: "術後の低栄養・褥瘡リスク、創傷治癒に必要な栄養摂取の不足", symptomIds: ["hf2_s6"] },
      { id: "hf2_g4", patternNo: 6, pattern: "認知－知覚", description: "急性疼痛・術後せん妄・環境変化による認知知覚機能の変調", symptomIds: ["hf2_s1","hf2_s5"] },
      { id: "hf2_g5", patternNo: 7, pattern: "自己知覚－自己概念", description: "ADL低下・施設入所・再骨折への不安・抑うつ・役割変化", symptomIds: ["hf2_s8"] },
    ],
    nandaDiagnoses: [
      {
        id: "hf2_n1", code: "00132", label: "急性疼痛", priority: "高",
        definition: "組織損傷に伴う不快な感覚・情動体験（突然または緩徐に発症し、軽度から重度、終わりが予測できる状態）",
        gordonIds: ["hf2_g4"], symptomIds: ["hf2_s1","hf2_s2"],
        noc: "疼痛コントロール、安楽状態",
        nic: "疼痛管理、鎮痛薬投与管理、体位管理（患肢挙上）"
      },
      {
        id: "hf2_n2", code: "00085", label: "身体可動性障害", priority: "高",
        definition: "身体または四肢の随意的・意図的な動きが制限されている状態",
        gordonIds: ["hf2_g1"], symptomIds: ["hf2_s2","hf2_s3"],
        noc: "可動性、歩行",
        nic: "運動療法（筋力強化・歩行訓練）、理学療法士との連携、補助具使用指導"
      },
      {
        id: "hf2_n3", code: "00304", label: "転倒転落リスク状態", priority: "高",
        definition: "転倒・転落事故が起こりやすく、身体的危害を引き起こすリスクがある状態",
        gordonIds: ["hf2_g1","hf2_g4"], symptomIds: ["hf2_s2","hf2_s5"],
        noc: "転倒転落リスク抑制",
        nic: "転倒予防、環境整備、離床センサー設置、骨粗鬆症治療支援"
      },
      {
        id: "hf2_n4", code: "00249", label: "褥瘡リスク状態", priority: "高",
        definition: "局所的圧力または圧力とずれ力の組み合わせにより、骨突出部の皮膚・皮下組織が損傷しやすい状態",
        gordonIds: ["hf2_g3"], symptomIds: ["hf2_s6"],
        noc: "皮膚統合性：損傷なし",
        nic: "褥瘡予防、体位変換（2時間ごと）、エアマットレス使用、皮膚観察"
      },
      {
        id: "hf2_n5", code: "00291", label: "深部静脈血栓症リスク状態", priority: "高",
        definition: "下肢深部静脈内に血栓が形成されやすい状態",
        gordonIds: ["hf2_g1"], symptomIds: ["hf2_s4"],
        noc: "凝固状態",
        nic: "DVT予防（弾性ストッキング・間欠的空気圧迫法）、抗凝固療法管理、早期離床"
      },
      {
        id: "hf2_n6", code: "00146", label: "不安", priority: "中",
        definition: "原因不明の漠然とした不快感と自律神経系の反応を伴う状態",
        gordonIds: ["hf2_g5"], symptomIds: ["hf2_s8"],
        noc: "不安レベル",
        nic: "不安軽減、情緒的サポート、退院支援・社会資源活用の情報提供"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🫘 慢性腎不全（CKD）
  // ─────────────────────────────────────────────
  ckd: {
    id: "ckd",
    label: "慢性腎不全",
    labelEn: "Chronic Kidney Disease",
    icon: "🫘",
    theme: {
      primary: "#0f766e",
      light: "#f0fdfa",
      mid: "#5eead4",
      dark: "#134e4a",
      gradient: "linear-gradient(135deg, #0f766e, #0d9488)"
    },
    causes: [
      { id: "ck_c1", text: "糖尿病性腎症（最多原因・透析導入の第1位）" },
      { id: "ck_c2", text: "慢性糸球体腎炎（IgA腎症・膜性腎症）" },
      { id: "ck_c3", text: "高血圧性腎硬化症" },
      { id: "ck_c4", text: "多発性嚢胞腎・ループス腎炎など" },
    ],
    pathophysiology: [
      { id: "ck_p1", text: "糸球体濾過量（GFR）の不可逆的低下", causeIds: ["ck_c1","ck_c2","ck_c3"] },
      { id: "ck_p2", text: "尿毒素蓄積（BUN・Cr上昇）→全身への毒性", causeIds: ["ck_p1"] },
      { id: "ck_p3", text: "水分・電解質・酸塩基平衡障害（高K・代謝性アシドーシス）", causeIds: ["ck_p1"] },
      { id: "ck_p4", text: "エリスロポエチン産生低下→腎性貧血", causeIds: ["ck_p1"] },
      { id: "ck_p5", text: "レニン過剰産生→高血圧・体液貯留", causeIds: ["ck_p1"] },
      { id: "ck_p6", text: "活性型ビタミンD産生低下→二次性副甲状腺機能亢進症→骨病変", causeIds: ["ck_p1"] },
    ],
    symptoms: [
      { id: "ck_s1", text: "浮腫（顔面・下腿）・体重増加・尿量減少", pathoIds: ["ck_p3","ck_p5"] },
      { id: "ck_s2", text: "高血圧・頭痛・頭重感", pathoIds: ["ck_p5"] },
      { id: "ck_s3", text: "貧血症状（倦怠感・動悸・息切れ・顔面蒼白）", pathoIds: ["ck_p4"] },
      { id: "ck_s4", text: "食欲不振・悪心・嘔吐（尿毒症症状）", pathoIds: ["ck_p2"] },
      { id: "ck_s5", text: "掻痒感・皮膚乾燥・色素沈着", pathoIds: ["ck_p2"] },
      { id: "ck_s6", text: "易骨折・骨痛（腎性骨異栄養症）", pathoIds: ["ck_p6"] },
      { id: "ck_s7", text: "意識障害・痙攣・末梢神経障害（尿毒症性脳症）", pathoIds: ["ck_p2","ck_p3"] },
      { id: "ck_s8", text: "透析療法への適応（ESKD：末期腎不全）", pathoIds: ["ck_p1","ck_p2"] },
    ],
    gordonPatterns: [
      { id: "ck_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "食事療法（蛋白・K・P・水分制限）・服薬・透析管理の自己管理の複雑さ", symptomIds: ["ck_s1","ck_s2","ck_s8"] },
      { id: "ck_g2", patternNo: 2, pattern: "栄養－代謝", description: "食事制限（蛋白・カリウム・リン・塩分・水分）による栄養管理の複雑さ", symptomIds: ["ck_s4","ck_s1"] },
      { id: "ck_g3", patternNo: 4, pattern: "活動－運動", description: "腎性貧血・倦怠感・浮腫による活動耐性低下、ADL制限", symptomIds: ["ck_s3","ck_s1"] },
      { id: "ck_g4", patternNo: 11, pattern: "価値－信念", description: "透析導入・腎移植など重大な治療選択に関わる価値観・意思決定の葛藤", symptomIds: ["ck_s8"] },
      { id: "ck_g5", patternNo: 7, pattern: "自己知覚－自己概念", description: "慢性疾患・透析依存・活動制限による抑うつ・自己効力感低下", symptomIds: ["ck_s3","ck_s4"] },
    ],
    nandaDiagnoses: [
      {
        id: "ck_n1", code: "00026", label: "体液量過剰", priority: "高",
        definition: "等張性体液の貯留が増加し、循環血液量が過剰になった状態",
        gordonIds: ["ck_g2"], symptomIds: ["ck_s1","ck_s2"],
        noc: "体液バランス、電解質バランス",
        nic: "体液管理、水分制限の指導、IN/OUTバランス記録、透析管理"
      },
      {
        id: "ck_n2", code: "00092", label: "活動耐性低下", priority: "高",
        definition: "日常生活に必要な活動を行うのに十分な生理的・心理的エネルギーが不足した状態",
        gordonIds: ["ck_g3"], symptomIds: ["ck_s3"],
        noc: "活動耐性",
        nic: "活動療法、エネルギー管理、エリスロポエチン製剤投与管理"
      },
      {
        id: "ck_n3", code: "00002", label: "栄養摂取消費バランス異常：必要量以下", priority: "高",
        definition: "代謝ニーズを満たすには不十分な栄養摂取量",
        gordonIds: ["ck_g2"], symptomIds: ["ck_s4"],
        noc: "栄養状態",
        nic: "栄養管理（低蛋白・低K・低P食）、食事療法の患者教育"
      },
      {
        id: "ck_n4", code: "00078", label: "非効果的自己健康管理", priority: "高",
        definition: "慢性疾患の治療計画を日常生活に組み込む能力が不十分な状態",
        gordonIds: ["ck_g1"], symptomIds: ["ck_s1","ck_s8"],
        noc: "疾患プロセスの知識、コンプライアンス行動",
        nic: "自己管理支援、患者教育（食事・水分・透析）、社会資源の活用"
      },
      {
        id: "ck_n5", code: "00051", label: "皮膚統合性障害リスク状態", priority: "中",
        definition: "皮膚が損傷しやすく、健康を損なうおそれがある状態",
        gordonIds: ["ck_g3"], symptomIds: ["ck_s5"],
        noc: "皮膚統合性：損傷なし",
        nic: "皮膚観察、保湿ケア、掻痒感管理（抗ヒスタミン薬・透析効率改善）"
      },
      {
        id: "ck_n6", code: "00083", label: "意思決定葛藤", priority: "中",
        definition: "相反する行動のどれを選択するかわからず、価値観・信念・ゴールへの脅威を知覚した状態",
        gordonIds: ["ck_g4"], symptomIds: ["ck_s8"],
        noc: "意思決定",
        nic: "意思決定支援、ACP（アドバンス・ケア・プランニング）、家族への情報提供"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🎗 大腸がん
  // ─────────────────────────────────────────────
  colorectalCancer: {
    id: "colorectalCancer",
    label: "大腸がん",
    labelEn: "Colorectal Cancer",
    icon: "🎗",
    theme: {
      primary: "#be185d",
      light: "#fdf2f8",
      mid: "#f9a8d4",
      dark: "#831843",
      gradient: "linear-gradient(135deg, #be185d, #9d174d)"
    },
    causes: [
      { id: "cc_c1", text: "食生活（高脂肪・低食物繊維・赤肉・加工肉）" },
      { id: "cc_c2", text: "遺伝的素因（家族性大腸腺腫症・リンチ症候群）" },
      { id: "cc_c3", text: "腺腫（ポリープ）からの癌化（腺腫－癌連関）" },
      { id: "cc_c4", text: "炎症性腸疾患（潰瘍性大腸炎・クローン病）" },
      { id: "cc_c5", text: "肥満・糖尿病・喫煙・飲酒・運動不足" },
    ],
    pathophysiology: [
      { id: "cc_p1", text: "大腸粘膜の悪性腫瘍→腸管狭窄・閉塞", causeIds: ["cc_c3","cc_c1"] },
      { id: "cc_p2", text: "腫瘍からの出血→貧血・血便", causeIds: ["cc_p1"] },
      { id: "cc_p3", text: "腸管通過障害→便秘・腸閉塞", causeIds: ["cc_p1"] },
      { id: "cc_p4", text: "術後：人工肛門（ストーマ）造設・腸管切除", causeIds: ["cc_p1"] },
      { id: "cc_p5", text: "がん悪液質→栄養障害・体重減少・全身倦怠", causeIds: ["cc_p1","cc_p2"] },
    ],
    symptoms: [
      { id: "cc_s1", text: "血便・下血・便潜血陽性", pathoIds: ["cc_p2"] },
      { id: "cc_s2", text: "便通異常（便秘・下痢・便柱狭細）", pathoIds: ["cc_p3"] },
      { id: "cc_s3", text: "貧血症状（倦怠感・動悸・頭痛・顔面蒼白）", pathoIds: ["cc_p2"] },
      { id: "cc_s4", text: "腹痛・腹部膨満・悪心（腸閉塞症状）", pathoIds: ["cc_p3"] },
      { id: "cc_s5", text: "体重減少・食欲不振（がん悪液質）", pathoIds: ["cc_p5"] },
      { id: "cc_s6", text: "ストーマに伴う皮膚障害・管理困難", pathoIds: ["cc_p4"] },
      { id: "cc_s7", text: "術後疼痛・創部感染リスク", pathoIds: ["cc_p4"] },
      { id: "cc_s8", text: "ボディイメージ変容・不安・抑うつ（ストーマ・がん告知）", pathoIds: ["cc_p4","cc_p5"] },
    ],
    gordonPatterns: [
      { id: "cc_g1", patternNo: 2, pattern: "栄養－代謝", description: "がん悪液質・術後の食事制限による栄養摂取不足、創傷治癒に必要な栄養", symptomIds: ["cc_s3","cc_s5","cc_s7"] },
      { id: "cc_g2", patternNo: 3, pattern: "排泄", description: "腸管切除・ストーマ造設による排泄パターンの恒久的変化、ストーマ自己管理", symptomIds: ["cc_s2","cc_s6"] },
      { id: "cc_g3", patternNo: 4, pattern: "活動－運動", description: "術後疼痛・倦怠感・化学療法副作用による活動制限", symptomIds: ["cc_s3","cc_s5"] },
      { id: "cc_g4", patternNo: 7, pattern: "自己知覚－自己概念", description: "ストーマ造設・がん告知によるボディイメージ変容・死への不安・抑うつ", symptomIds: ["cc_s8"] },
      { id: "cc_g5", patternNo: 1, pattern: "健康知覚－健康管理", description: "ストーマケア技術習得・化学療法管理・再発予防のための健康管理行動", symptomIds: ["cc_s6","cc_s7"] },
    ],
    nandaDiagnoses: [
      {
        id: "cc_n1", code: "00132", label: "急性疼痛", priority: "高",
        definition: "組織損傷に伴う不快な感覚・情動体験（術後の急性疼痛）",
        gordonIds: ["cc_g3"], symptomIds: ["cc_s7"],
        noc: "疼痛コントロール",
        nic: "疼痛管理、PCA（患者管理鎮痛法）管理、体位管理"
      },
      {
        id: "cc_n2", code: "00002", label: "栄養摂取消費バランス異常：必要量以下", priority: "高",
        definition: "代謝ニーズを満たすには不十分な栄養摂取量",
        gordonIds: ["cc_g1"], symptomIds: ["cc_s5","cc_s3"],
        noc: "栄養状態",
        nic: "栄養管理、経腸栄養・輸液管理、食事摂取量の観察"
      },
      {
        id: "cc_n3", code: "00046", label: "皮膚統合性障害", priority: "高",
        definition: "皮膚が変化した状態",
        gordonIds: ["cc_g2","cc_g5"], symptomIds: ["cc_s6"],
        noc: "皮膚統合性：損傷なし、ストーマ機能",
        nic: "ストーマケア、皮膚保護、装具交換技術指導、WOCナース連携"
      },
      {
        id: "cc_n4", code: "00118", label: "ボディイメージ混乱", priority: "高",
        definition: "自分の身体の心的イメージが混乱した状態",
        gordonIds: ["cc_g4"], symptomIds: ["cc_s8"],
        noc: "ボディイメージ",
        nic: "ボディイメージ強化、情緒的サポート、ストーマ患者会・ピアサポート紹介"
      },
      {
        id: "cc_n5", code: "00078", label: "非効果的自己健康管理", priority: "中",
        definition: "慢性疾患の治療計画を日常生活に組み込む能力が不十分な状態",
        gordonIds: ["cc_g5"], symptomIds: ["cc_s6"],
        noc: "ストーマ自己管理",
        nic: "患者教育（ストーマ管理・化学療法副作用対処）、退院支援"
      },
      {
        id: "cc_n6", code: "00146", label: "不安", priority: "中",
        definition: "原因不明の漠然とした不快感と自律神経系の反応を伴う状態",
        gordonIds: ["cc_g4"], symptomIds: ["cc_s8"],
        noc: "不安レベル",
        nic: "不安軽減、がん告知後の心理的支援、緩和ケアチームとの連携"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🌧 うつ病（大うつ病性障害）
  // ─────────────────────────────────────────────
  depression: {
    id: "depression",
    label: "うつ病",
    labelEn: "Major Depressive Disorder",
    icon: "🌧",
    theme: {
      primary: "#475569",
      light: "#f8fafc",
      mid: "#94a3b8",
      dark: "#1e293b",
      gradient: "linear-gradient(135deg, #475569, #334155)"
    },
    causes: [
      { id: "dep_c1", text: "脳内モノアミン（セロトニン・ノルアドレナリン・ドーパミン）の機能低下" },
      { id: "dep_c2", text: "心理社会的ストレス（喪失体験・過重労働・人間関係）" },
      { id: "dep_c3", text: "遺伝的素因・パーソナリティ（完璧主義・執着気質）" },
      { id: "dep_c4", text: "身体疾患・薬剤性（甲状腺機能低下症・ステロイドなど）" },
    ],
    pathophysiology: [
      { id: "dep_p1", text: "セロトニン・ノルアドレナリン系の機能不全→情動調節障害", causeIds: ["dep_c1","dep_c3"] },
      { id: "dep_p2", text: "HPA軸の過活動→コルチゾール過剰分泌", causeIds: ["dep_c2","dep_c1"] },
      { id: "dep_p3", text: "前頭前野・扁桃体・海馬の機能・構造変化", causeIds: ["dep_p1","dep_p2"] },
      { id: "dep_p4", text: "睡眠・食欲・エネルギー調節機能の障害", causeIds: ["dep_p1","dep_p3"] },
      { id: "dep_p5", text: "認知機能低下・否定的認知スキーマの固定化", causeIds: ["dep_p3"] },
    ],
    symptoms: [
      { id: "dep_s1", text: "抑うつ気分・悲哀感・虚無感（ほぼ毎日・終日）", pathoIds: ["dep_p1","dep_p3"] },
      { id: "dep_s2", text: "興味・喜びの喪失（アンヘドニア）・意欲低下", pathoIds: ["dep_p1","dep_p3"] },
      { id: "dep_s3", text: "睡眠障害（不眠・過眠・早朝覚醒）", pathoIds: ["dep_p4"] },
      { id: "dep_s4", text: "食欲変化（減退または増加）・体重変動", pathoIds: ["dep_p4"] },
      { id: "dep_s5", text: "疲労感・気力低下・精神運動制止または焦燥", pathoIds: ["dep_p2","dep_p4"] },
      { id: "dep_s6", text: "集中力・思考力・決断力の低下", pathoIds: ["dep_p5"] },
      { id: "dep_s7", text: "無価値感・過剰な罪責感・自己否定", pathoIds: ["dep_p3","dep_p5"] },
      { id: "dep_s8", text: "希死念慮・自殺企図リスク", pathoIds: ["dep_p3","dep_p5"] },
    ],
    gordonPatterns: [
      { id: "dep_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "服薬継続・受診行動・再発防止のためのセルフケア行動の障害", symptomIds: ["dep_s2","dep_s6"] },
      { id: "dep_g2", patternNo: 2, pattern: "栄養－代謝", description: "食欲不振または過食による栄養・体重管理の障害", symptomIds: ["dep_s4"] },
      { id: "dep_g3", patternNo: 5, pattern: "睡眠－休息", description: "不眠・早朝覚醒・過眠による睡眠パターン障害と昼夜リズム混乱", symptomIds: ["dep_s3","dep_s5"] },
      { id: "dep_g4", patternNo: 7, pattern: "自己知覚－自己概念", description: "無価値感・罪責感・希死念慮による自己概念の著明な障害", symptomIds: ["dep_s7","dep_s8"] },
      { id: "dep_g5", patternNo: 10, pattern: "コーピング－ストレス耐性", description: "ストレスへの対処能力低下・問題解決困難・社会的引きこもり", symptomIds: ["dep_s1","dep_s2","dep_s5"] },
    ],
    nandaDiagnoses: [
      {
        id: "dep_n1", code: "00124", label: "絶望感", priority: "高",
        definition: "自分自身のために可能な選択肢が限られているか存在しないと認識し、自分のエネルギーを動員できない状態",
        gordonIds: ["dep_g4"], symptomIds: ["dep_s7","dep_s8"],
        noc: "希望、抑うつレベル、自殺自傷リスク",
        nic: "希望の育成、自殺予防、情緒的サポート、安全確保（環境調整）"
      },
      {
        id: "dep_n2", code: "00198", label: "睡眠パターン混乱", priority: "高",
        definition: "時間制限された睡眠の中断により苦痛が生じ、望む生活を損なう状態",
        gordonIds: ["dep_g3"], symptomIds: ["dep_s3","dep_s5"],
        noc: "睡眠",
        nic: "睡眠促進、睡眠衛生指導、薬物療法管理（抗うつ薬）"
      },
      {
        id: "dep_n3", code: "00093", label: "疲労", priority: "高",
        definition: "通常の活動を維持できないほどの持続する圧倒されるような倦怠感",
        gordonIds: ["dep_g3","dep_g5"], symptomIds: ["dep_s5","dep_s2"],
        noc: "疲労レベル、活動耐性",
        nic: "エネルギー管理、段階的活動計画（行動活性化療法）"
      },
      {
        id: "dep_n4", code: "00052", label: "社会的相互作用障害", priority: "中",
        definition: "社会的交流の量が不十分・過剰・または効果のない状態",
        gordonIds: ["dep_g5"], symptomIds: ["dep_s1","dep_s2"],
        noc: "社会的相互作用スキル",
        nic: "社会化促進、認知行動療法的アプローチ、作業療法との連携"
      },
      {
        id: "dep_n5", code: "00078", label: "非効果的自己健康管理", priority: "中",
        definition: "慢性疾患の治療計画を日常生活に組み込む能力が不十分な状態",
        gordonIds: ["dep_g1"], symptomIds: ["dep_s2","dep_s6"],
        noc: "コンプライアンス行動：処方された薬物療法",
        nic: "服薬管理支援、心理教育（疾患理解・再発サイン）、家族への教育"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🌀 統合失調症
  // ─────────────────────────────────────────────
  schizophrenia: {
    id: "schizophrenia",
    label: "統合失調症",
    labelEn: "Schizophrenia",
    icon: "🌀",
    theme: {
      primary: "#0369a1",
      light: "#f0f9ff",
      mid: "#7dd3fc",
      dark: "#0c4a6e",
      gradient: "linear-gradient(135deg, #0369a1, #075985)"
    },
    causes: [
      { id: "sz_c1", text: "ドーパミン過活動仮説（中脳辺縁系・D2受容体）" },
      { id: "sz_c2", text: "グルタミン酸（NMDA受容体）機能低下仮説" },
      { id: "sz_c3", text: "遺伝的素因（一卵性双生児の一致率約50%）" },
      { id: "sz_c4", text: "神経発達障害・周産期合併症・心理社会的ストレス" },
    ],
    pathophysiology: [
      { id: "sz_p1", text: "中脳辺縁系ドーパミン過活動→陽性症状出現", causeIds: ["sz_c1","sz_c3"] },
      { id: "sz_p2", text: "前頭前野ドーパミン低下→認知機能・陰性症状障害", causeIds: ["sz_c1","sz_c2"] },
      { id: "sz_p3", text: "前頭葉・側頭葉・海馬の構造・機能異常", causeIds: ["sz_c4","sz_p2"] },
      { id: "sz_p4", text: "現実検討能力・自己意識の障害", causeIds: ["sz_p1","sz_p3"] },
      { id: "sz_p5", text: "自律神経機能障害・代謝異常（抗精神病薬副作用含む）", causeIds: ["sz_p2"] },
    ],
    symptoms: [
      { id: "sz_s1", text: "幻覚（幻聴が最多・命令する声・批評する声）", pathoIds: ["sz_p1","sz_p4"] },
      { id: "sz_s2", text: "妄想（被害妄想・関係妄想・誇大妄想）", pathoIds: ["sz_p1","sz_p4"] },
      { id: "sz_s3", text: "思考障害（まとまりのない発語・思考散乱）", pathoIds: ["sz_p3","sz_p4"] },
      { id: "sz_s4", text: "陰性症状（感情鈍麻・意欲低下・社会的引きこもり）", pathoIds: ["sz_p2","sz_p3"] },
      { id: "sz_s5", text: "認知機能障害（記憶・注意・遂行機能の低下）", pathoIds: ["sz_p2","sz_p3"] },
      { id: "sz_s6", text: "セルフケア能力低下（清潔・食事・服薬管理）", pathoIds: ["sz_p2","sz_p4"] },
      { id: "sz_s7", text: "抗精神病薬副作用（錐体外路症状・代謝症候群）", pathoIds: ["sz_p5"] },
      { id: "sz_s8", text: "自傷・他害リスク・興奮状態（急性期）", pathoIds: ["sz_p1","sz_p4"] },
    ],
    gordonPatterns: [
      { id: "sz_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "病識欠如・服薬自己中断・再発サインへの気づきの欠如", symptomIds: ["sz_s2","sz_s6"] },
      { id: "sz_g2", patternNo: 2, pattern: "栄養－代謝", description: "セルフケア低下による食事の不規則化、抗精神病薬による代謝症候群（肥満・高血糖）", symptomIds: ["sz_s6","sz_s7"] },
      { id: "sz_g3", patternNo: 6, pattern: "認知－知覚", description: "幻覚・妄想・思考障害・認知機能低下による現実認識の著明な障害", symptomIds: ["sz_s1","sz_s2","sz_s3","sz_s5"] },
      { id: "sz_g4", patternNo: 7, pattern: "自己知覚－自己概念", description: "病識欠如・自尊感情低下・スティグマによる自己概念の障害", symptomIds: ["sz_s4","sz_s6"] },
      { id: "sz_g5", patternNo: 10, pattern: "コーピング－ストレス耐性", description: "ストレス対処能力の低下・再発誘因への脆弱性（脆弱性－ストレスモデル）", symptomIds: ["sz_s4","sz_s8"] },
      { id: "sz_g6", patternNo: 8, pattern: "役割－関係", description: "社会的引きこもり・対人関係障害・家族関係の変化・社会復帰困難", symptomIds: ["sz_s4","sz_s5"] },
    ],
    nandaDiagnoses: [
      {
        id: "sz_n1", code: "00051", label: "言語的コミュニケーション障害", priority: "高",
        definition: "思考・感情・ニーズを表現したり、他者のメッセージを理解する能力が低下または欠如した状態",
        gordonIds: ["sz_g3"], symptomIds: ["sz_s1","sz_s3"],
        noc: "コミュニケーション：表出",
        nic: "コミュニケーション強化、現実見当識訓練、構造化された会話介入"
      },
      {
        id: "sz_n2", code: "00108", label: "セルフケア不足：入浴・清潔", priority: "高",
        definition: "入浴・清潔行為を独力で行う能力が低下した状態",
        gordonIds: ["sz_g4"], symptomIds: ["sz_s6"],
        noc: "セルフケア：清潔",
        nic: "セルフケア支援（清潔・整容・更衣）、段階的自立促進"
      },
      {
        id: "sz_n3", code: "00078", label: "非効果的自己健康管理", priority: "高",
        definition: "慢性疾患の治療計画を日常生活に組み込む能力が不十分な状態",
        gordonIds: ["sz_g1"], symptomIds: ["sz_s2","sz_s6"],
        noc: "コンプライアンス行動：処方された薬物療法",
        nic: "服薬管理、心理教育（疾患・薬・再発サイン）、家族への教育"
      },
      {
        id: "sz_n4", code: "00069", label: "非効果的コーピング", priority: "高",
        definition: "ストレッサーに対する適切な評価・適切な選択反応が困難な状態",
        gordonIds: ["sz_g5"], symptomIds: ["sz_s4","sz_s8"],
        noc: "コーピング",
        nic: "コーピング強化、SST（社会生活技能訓練）、危機介入"
      },
      {
        id: "sz_n5", code: "00052", label: "社会的相互作用障害", priority: "中",
        definition: "社会的交流の量が不十分・過剰または効果のない状態",
        gordonIds: ["sz_g6"], symptomIds: ["sz_s4","sz_s5"],
        noc: "社会的相互作用スキル",
        nic: "社会化促進、SST、デイケア・作業療法との連携"
      },
      {
        id: "sz_n6", code: "00004", label: "感染リスク状態", priority: "中",
        definition: "病原微生物による侵襲を受けやすく健康を損なうリスクがある状態",
        gordonIds: ["sz_g2"], symptomIds: ["sz_s7","sz_s6"],
        noc: "免疫状態",
        nic: "感染防止、口腔・皮膚ケア、副作用モニタリング（白血球数確認）"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🧒 川崎病（小児科）
  // ─────────────────────────────────────────────
  kawasaki: {
    id: "kawasaki",
    label: "川崎病",
    labelEn: "Kawasaki Disease",
    icon: "🧒",
    theme: {
      primary: "#ea580c",
      light: "#fff7ed",
      mid: "#fdba74",
      dark: "#7c2d12",
      gradient: "linear-gradient(135deg, #ea580c, #c2410c)"
    },
    causes: [
      { id: "kw_c1", text: "原因不明（感染契機の免疫異常・過剰炎症反応が有力説）" },
      { id: "kw_c2", text: "遺伝的素因（アジア系・特に日本人に多い）" },
      { id: "kw_c3", text: "好発年齢：生後6ヵ月〜5歳、男児にやや多い" },
      { id: "kw_c4", text: "細菌・ウイルス感染（溶連菌・ウイルスなど）が誘因との説" },
    ],
    pathophysiology: [
      { id: "kw_p1", text: "免疫系の過剰活性化→全身性血管炎（中型動脈を主体）", causeIds: ["kw_c1","kw_c2"] },
      { id: "kw_p2", text: "冠動脈壁の炎症→冠動脈瘤形成リスク", causeIds: ["kw_p1"] },
      { id: "kw_p3", text: "サイトカイン（TNF-α・IL-1・IL-6）の大量産生→発熱・炎症", causeIds: ["kw_p1"] },
      { id: "kw_p4", text: "血小板増加・血液凝固亢進→血栓形成リスク", causeIds: ["kw_p2","kw_p3"] },
      { id: "kw_p5", text: "全身の粘膜・皮膚・リンパ節への炎症波及", causeIds: ["kw_p3"] },
    ],
    symptoms: [
      { id: "kw_s1", text: "5日以上続く発熱（38.5℃以上・解熱剤が効きにくい）", pathoIds: ["kw_p3"] },
      { id: "kw_s2", text: "両側眼球結膜の充血（眼脂を伴わない）", pathoIds: ["kw_p5"] },
      { id: "kw_s3", text: "口唇・口腔粘膜の変化（苺舌・口唇発赤・亀裂）", pathoIds: ["kw_p5"] },
      { id: "kw_s4", text: "発疹（不定形・躯幹中心・BCG接種部位の発赤）", pathoIds: ["kw_p5"] },
      { id: "kw_s5", text: "手足の変化（急性期：硬性浮腫・紅斑、回復期：指先の膜様落屑）", pathoIds: ["kw_p5"] },
      { id: "kw_s6", text: "頸部リンパ節腫脹（1.5cm以上・通常片側）", pathoIds: ["kw_p5"] },
      { id: "kw_s7", text: "冠動脈瘤・心筋炎・心膜炎（心合併症）", pathoIds: ["kw_p2","kw_p4"] },
      { id: "kw_s8", text: "不機嫌・哺乳不良・易刺激性（乳幼児特有の苦痛表現）", pathoIds: ["kw_p3"] },
    ],
    gordonPatterns: [
      { id: "kw_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "親（保護者）による疾患・治療・再発サイン・長期フォローの理解と管理", symptomIds: ["kw_s1","kw_s7"] },
      { id: "kw_g2", patternNo: 2, pattern: "栄養－代謝", description: "高熱・口腔粘膜障害による哺乳不良・水分摂取不足・脱水リスク", symptomIds: ["kw_s1","kw_s3","kw_s8"] },
      { id: "kw_g3", patternNo: 4, pattern: "活動－運動", description: "発熱・倦怠感・心合併症による活動制限、安静保持の必要性", symptomIds: ["kw_s1","kw_s7","kw_s8"] },
      { id: "kw_g4", patternNo: 6, pattern: "認知－知覚", description: "乳幼児の疼痛・不快感の表現困難（不機嫌・泣き止まない・易刺激性）", symptomIds: ["kw_s8"] },
      { id: "kw_g5", patternNo: 7, pattern: "自己知覚－自己概念", description: "長期入院・治療に伴う親の不安・罪悪感・家族全体への心理的負担", symptomIds: ["kw_s7","kw_s8"] },
    ],
    nandaDiagnoses: [
      {
        id: "kw_n1", code: "00007", label: "体温調節障害：高体温", priority: "高",
        definition: "体温が正常範囲を超えて上昇している状態",
        gordonIds: ["kw_g2"], symptomIds: ["kw_s1"],
        noc: "体温調節",
        nic: "解熱処置（クーリング・解熱薬投与）、IVIG（免疫グロブリン大量療法）管理、水分補給"
      },
      {
        id: "kw_n2", code: "00029", label: "心拍出量減少リスク状態（冠動脈瘤）", priority: "高",
        definition: "冠動脈瘤・心筋炎による心ポンプ機能低下リスクがある状態",
        gordonIds: ["kw_g3"], symptomIds: ["kw_s7"],
        noc: "心臓ポンプ効果",
        nic: "心臓モニタリング、心エコー観察、アスピリン療法管理、活動制限"
      },
      {
        id: "kw_n3", code: "00026", label: "体液量不足リスク状態", priority: "高",
        definition: "血管内・細胞間・細胞内体液のいずれかが減少するリスクがある状態",
        gordonIds: ["kw_g2"], symptomIds: ["kw_s1","kw_s3","kw_s8"],
        noc: "体液バランス",
        nic: "水分・電解質管理、経口補水・点滴管理、尿量・皮膚ツルゴール観察"
      },
      {
        id: "kw_n4", code: "00132", label: "急性疼痛", priority: "中",
        definition: "組織の炎症に伴う不快な感覚・情動体験（乳幼児では不機嫌・易刺激性として表出）",
        gordonIds: ["kw_g4"], symptomIds: ["kw_s8","kw_s5"],
        noc: "疼痛コントロール（小児疼痛スケール活用）",
        nic: "疼痛管理、非薬物的介入（抱っこ・遊び・環境調整）、FLACC/フェイススケール活用"
      },
      {
        id: "kw_n5", code: "00146", label: "不安（親・家族）", priority: "中",
        definition: "保護者が子どもの疾患・予後・冠動脈合併症に対して感じる漠然とした不快感・恐怖",
        gordonIds: ["kw_g5"], symptomIds: ["kw_s7"],
        noc: "不安レベル（保護者）、家族コーピング",
        nic: "家族サポート、疾患・治療・退院後管理に関する情報提供、心理的サポート"
      },
      {
        id: "kw_n6", code: "00078", label: "非効果的自己健康管理（保護者による管理）", priority: "中",
        definition: "保護者が退院後の長期管理（アスピリン内服・定期受診・運動制限）を生活に組み込む能力が不十分な状態",
        gordonIds: ["kw_g1"], symptomIds: ["kw_s7"],
        noc: "疾患プロセスの知識（保護者）",
        nic: "退院指導（内服管理・発熱時対応・受診目安）、心臓専門外来との連携"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🤰 妊娠高血圧症候群（産科・母性）
  // ─────────────────────────────────────────────
  preeclampsia: {
    id: "preeclampsia",
    label: "妊娠高血圧症候群",
    labelEn: "Hypertensive Disorders of Pregnancy",
    icon: "🤰",
    theme: {
      primary: "#db2777",
      light: "#fdf2f8",
      mid: "#f9a8d4",
      dark: "#831843",
      gradient: "linear-gradient(135deg, #db2777, #be185d)"
    },
    causes: [
      { id: "pe_c1", text: "胎盤形成不全（絨毛外トロホブラスト浸潤障害）→胎盤虚血" },
      { id: "pe_c2", text: "初産婦・多胎妊娠・肥満・糖尿病・高齢妊娠" },
      { id: "pe_c3", text: "慢性高血圧・腎疾患・抗リン脂質抗体症候群の既往" },
      { id: "pe_c4", text: "遺伝的素因（母親・姉妹の既往）" },
    ],
    pathophysiology: [
      { id: "pe_p1", text: "胎盤虚血→酸化ストレス・炎症性サイトカイン放出", causeIds: ["pe_c1","pe_c2"] },
      { id: "pe_p2", text: "血管内皮細胞障害→全身血管攣縮→高血圧", causeIds: ["pe_p1"] },
      { id: "pe_p3", text: "糸球体内皮障害→蛋白尿・腎機能低下", causeIds: ["pe_p2"] },
      { id: "pe_p4", text: "血管透過性亢進→浮腫・低アルブミン血症", causeIds: ["pe_p2"] },
      { id: "pe_p5", text: "脳血管攣縮→子癇発作リスク・HELLP症候群", causeIds: ["pe_p2","pe_p3"] },
      { id: "pe_p6", text: "胎盤血流低下→胎児発育不全・胎児機能不全", causeIds: ["pe_p2"] },
    ],
    symptoms: [
      { id: "pe_s1", text: "高血圧（収縮期≥140mmHg または拡張期≥90mmHg）", pathoIds: ["pe_p2"] },
      { id: "pe_s2", text: "蛋白尿（≥300mg/日）・腎機能低下", pathoIds: ["pe_p3"] },
      { id: "pe_s3", text: "浮腫（顔面・手・全身・急激な体重増加）", pathoIds: ["pe_p4"] },
      { id: "pe_s4", text: "頭痛・眼症状（閃輝暗点・視野障害）", pathoIds: ["pe_p5"] },
      { id: "pe_s5", text: "子癇発作（強直間代性痙攣・意識消失）", pathoIds: ["pe_p5"] },
      { id: "pe_s6", text: "上腹部痛・心窩部痛（肝被膜伸展・HELLP症候群）", pathoIds: ["pe_p5"] },
      { id: "pe_s7", text: "胎児発育不全・胎動減少・胎児機能不全", pathoIds: ["pe_p6"] },
      { id: "pe_s8", text: "不安・恐怖（母体・胎児の予後への不安）", pathoIds: ["pe_p4","pe_p5"] },
    ],
    gordonPatterns: [
      { id: "pe_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "安静保持・血圧管理・症状悪化の早期発見のためのセルフモニタリング行動", symptomIds: ["pe_s1","pe_s4","pe_s5"] },
      { id: "pe_g2", patternNo: 2, pattern: "栄養－代謝", description: "塩分制限・適切な体重管理・浮腫と低アルブミン血症への栄養介入", symptomIds: ["pe_s2","pe_s3"] },
      { id: "pe_g3", patternNo: 4, pattern: "活動－運動", description: "重症化予防のための安静指示・入院管理・活動制限への適応", symptomIds: ["pe_s1","pe_s3"] },
      { id: "pe_g4", patternNo: 6, pattern: "認知－知覚", description: "頭痛・視覚症状・子癇前兆の認識と早期報告行動", symptomIds: ["pe_s4","pe_s5"] },
      { id: "pe_g5", patternNo: 7, pattern: "自己知覚－自己概念", description: "胎児への影響・早産リスク・治療介入に対する不安・母親役割への影響", symptomIds: ["pe_s7","pe_s8"] },
      { id: "pe_g6", patternNo: 8, pattern: "役割－関係", description: "長期入院・安静制限による家族役割（上の子の育児・仕事）への影響", symptomIds: ["pe_s8"] },
    ],
    nandaDiagnoses: [
      {
        id: "pe_n1", code: "00025", label: "非効果的組織灌流リスク状態：脳・胎盤", priority: "高",
        definition: "脳血管攣縮・胎盤血流低下により組織への酸素供給が低下するリスクがある状態",
        gordonIds: ["pe_g4"], symptomIds: ["pe_s1","pe_s4","pe_s5"],
        noc: "循環状態、神経学的状態",
        nic: "血圧モニタリング（定期測定・降圧薬管理）、子癇予防（硫酸Mg投与）、神経症状観察"
      },
      {
        id: "pe_n2", code: "00026", label: "体液量過剰", priority: "高",
        definition: "血管透過性亢進・低アルブミン血症による体液の血管外への移行（浮腫）",
        gordonIds: ["pe_g2"], symptomIds: ["pe_s3","pe_s2"],
        noc: "体液バランス",
        nic: "体液管理（IN/OUT・体重・尿蛋白管理）、安静保持、塩分制限指導"
      },
      {
        id: "pe_n3", code: "00146", label: "不安", priority: "高",
        definition: "母体合併症・早産・胎児予後への漠然とした恐怖・不確実性に伴う不快感",
        gordonIds: ["pe_g5","pe_g6"], symptomIds: ["pe_s8"],
        noc: "不安レベル、家族コーピング",
        nic: "不安軽減、情報提供（病態・治療・胎児状態）、家族サポート"
      },
      {
        id: "pe_n4", code: "00132", label: "急性疼痛", priority: "中",
        definition: "血圧上昇・肝被膜伸展・頭蓋内圧変化による頭痛・上腹部痛",
        gordonIds: ["pe_g4"], symptomIds: ["pe_s4","pe_s6"],
        noc: "疼痛コントロール",
        nic: "疼痛管理（妊婦に安全な鎮痛薬の選択）、安静・環境調整（遮光・静粛）"
      },
      {
        id: "pe_n5", code: "00078", label: "非効果的自己健康管理", priority: "中",
        definition: "安静指示・血圧管理・症状モニタリングを日常生活に組み込む能力が不十分な状態",
        gordonIds: ["pe_g1"], symptomIds: ["pe_s1","pe_s3"],
        noc: "疾患プロセスの知識",
        nic: "患者教育（血圧測定・体重管理・症状悪化時の対応）、退院指導"
      },
      {
        id: "pe_n6", code: "00227", label: "非効果的胎児発育リスク状態", priority: "高",
        definition: "胎盤血流低下により胎児の正常な発育・健康が損なわれるリスクがある状態",
        gordonIds: ["pe_g5"], symptomIds: ["pe_s7"],
        noc: "胎児状態：分娩前",
        nic: "胎児モニタリング（NST・BPS）、胎動カウント指導、早産管理（コルチコステロイド投与）"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 👴 認知症（老年看護）
  // ─────────────────────────────────────────────
  dementia: {
    id: "dementia",
    label: "認知症",
    labelEn: "Dementia (Alzheimer's Disease)",
    icon: "👴",
    theme: {
      primary: "#92400e",
      light: "#fffbeb",
      mid: "#fbbf24",
      dark: "#451a03",
      gradient: "linear-gradient(135deg, #92400e, #78350f)"
    },
    causes: [
      { id: "dem_c1", text: "アルツハイマー型（アミロイドβ・タウ蛋白蓄積・最多）" },
      { id: "dem_c2", text: "脳血管性認知症（脳梗塞・脳出血の反復）" },
      { id: "dem_c3", text: "レビー小体型（レビー小体の皮質・脳幹への蓄積）" },
      { id: "dem_c4", text: "前頭側頭型（前頭葉・側頭葉の神経細胞変性）" },
    ],
    pathophysiology: [
      { id: "dem_p1", text: "神経細胞の変性・脱落→大脳皮質の萎縮", causeIds: ["dem_c1","dem_c2"] },
      { id: "dem_p2", text: "海馬・内嗅皮質の障害→記憶形成・保持機能の低下", causeIds: ["dem_p1"] },
      { id: "dem_p3", text: "前頭葉機能低下→実行機能・判断力・抑制機能の障害", causeIds: ["dem_p1"] },
      { id: "dem_p4", text: "脳内神経伝達物質（アセチルコリン）の減少", causeIds: ["dem_p1"] },
      { id: "dem_p5", text: "行動・心理症状（BPSD）：興奮・妄想・徘徊・抑うつ", causeIds: ["dem_p3","dem_p4"] },
    ],
    symptoms: [
      { id: "dem_s1", text: "記憶障害（近時記憶↓・同じことを何度も聞く）", pathoIds: ["dem_p2"] },
      { id: "dem_s2", text: "見当識障害（時間・場所・人物の認識困難）", pathoIds: ["dem_p2","dem_p3"] },
      { id: "dem_s3", text: "実行機能障害（料理・金銭管理・服薬管理ができない）", pathoIds: ["dem_p3"] },
      { id: "dem_s4", text: "BPSD（徘徊・興奮・暴言・妄想・抑うつ・不眠）", pathoIds: ["dem_p5"] },
      { id: "dem_s5", text: "セルフケア能力低下（食事・清潔・排泄・更衣）", pathoIds: ["dem_p3","dem_p4"] },
      { id: "dem_s6", text: "嚥下障害・低栄養・脱水（進行期）", pathoIds: ["dem_p3","dem_p4"] },
      { id: "dem_s7", text: "転倒・骨折リスク（歩行障害・判断力低下）", pathoIds: ["dem_p3","dem_p5"] },
      { id: "dem_s8", text: "介護者の介護負担・バーンアウト・虐待リスク", pathoIds: ["dem_p5"] },
    ],
    gordonPatterns: [
      { id: "dem_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "病識低下による服薬管理・受診行動の困難、介護者による健康管理の代行", symptomIds: ["dem_s1","dem_s3"] },
      { id: "dem_g2", patternNo: 2, pattern: "栄養－代謝", description: "嚥下障害・食欲低下・食事動作の困難による低栄養・脱水・体重減少", symptomIds: ["dem_s6"] },
      { id: "dem_g3", patternNo: 3, pattern: "排泄", description: "見当識障害・運動機能低下による尿失禁・便失禁・排泄場所の誤認", symptomIds: ["dem_s2","dem_s5"] },
      { id: "dem_g4", patternNo: 4, pattern: "活動－運動", description: "認知機能低下・運動機能低下による活動制限・転倒リスク・廃用症候群", symptomIds: ["dem_s5","dem_s7"] },
      { id: "dem_g5", patternNo: 6, pattern: "認知－知覚", description: "記憶・見当識・実行機能・言語機能の障害による生活全般への影響", symptomIds: ["dem_s1","dem_s2","dem_s3"] },
      { id: "dem_g6", patternNo: 10, pattern: "コーピング－ストレス耐性", description: "BPSD・介護負担・家族関係の変化に対する患者・介護者双方のコーピング", symptomIds: ["dem_s4","dem_s8"] },
    ],
    nandaDiagnoses: [
      {
        id: "dem_n1", code: "00131", label: "記憶障害", priority: "高",
        definition: "記憶情報を想起または新しい情報を学習する能力が持続的に低下した状態",
        gordonIds: ["dem_g5"], symptomIds: ["dem_s1","dem_s2"],
        noc: "認知機能、記憶",
        nic: "現実見当識訓練、回想法、日課の構造化、環境整備（カレンダー・時計の活用）"
      },
      {
        id: "dem_n2", code: "00108", label: "セルフケア不足（入浴・清潔・更衣・摂食・排泄）", priority: "高",
        definition: "セルフケア活動を自立して実行する能力が低下した状態",
        gordonIds: ["dem_g3","dem_g4"], symptomIds: ["dem_s5","dem_s6"],
        noc: "セルフケア：ADL",
        nic: "セルフケア支援（段階的介助・残存機能の活用）、口腔ケア、嚥下訓練"
      },
      {
        id: "dem_n3", code: "00304", label: "転倒転落リスク状態", priority: "高",
        definition: "転倒・転落事故が起こりやすく、身体的危害を引き起こすリスクがある状態",
        gordonIds: ["dem_g4"], symptomIds: ["dem_s4","dem_s7"],
        noc: "転倒転落リスク抑制",
        nic: "転倒予防（環境整備・センサーマット・離床センサー）、歩行補助具の活用"
      },
      {
        id: "dem_n4", code: "00009", label: "急性混乱（せん妄）", priority: "高",
        definition: "意識・注意・認知・知覚の可逆的な障害が急速に発現した状態",
        gordonIds: ["dem_g5","dem_g6"], symptomIds: ["dem_s4","dem_s2"],
        noc: "認知機能、安全行動",
        nic: "せん妄管理（環境調整・昼夜リズム維持・身体拘束最小化）、原因除去"
      },
      {
        id: "dem_n5", code: "00061", label: "介護者役割緊張", priority: "高",
        definition: "家族介護者が介護の役割遂行において困難を感じている状態",
        gordonIds: ["dem_g6"], symptomIds: ["dem_s8"],
        noc: "介護者の健康状態、介護者のウェルビーイング",
        nic: "介護者支援（レスパイトケア・介護技術指導）、地域資源・サービス（デイサービス・訪問介護）の活用"
      },
      {
        id: "dem_n6", code: "00002", label: "栄養摂取消費バランス異常：必要量以下", priority: "中",
        definition: "代謝ニーズを満たすには不十分な栄養摂取量",
        gordonIds: ["dem_g2"], symptomIds: ["dem_s6"],
        noc: "栄養状態、嚥下状態",
        nic: "栄養管理、嚥下評価・訓練、食事環境の調整（食具・食形態の工夫）"
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 🏠 ALS（筋萎縮性側索硬化症）在宅療養（在宅看護）
  // ─────────────────────────────────────────────
  alsHomeCare: {
    id: "alsHomeCare",
    label: "ALS在宅療養",
    labelEn: "ALS Home Care (Amyotrophic Lateral Sclerosis)",
    icon: "🏠",
    theme: {
      primary: "#065f46",
      light: "#ecfdf5",
      mid: "#6ee7b7",
      dark: "#022c22",
      gradient: "linear-gradient(135deg, #065f46, #047857)"
    },
    causes: [
      { id: "als_c1", text: "孤発性ALS（原因不明・約90%）：運動ニューロンの選択的変性" },
      { id: "als_c2", text: "家族性ALS（約10%）：SOD1・TDP-43・FUS遺伝子変異" },
      { id: "als_c3", text: "上位・下位運動ニューロン両方の進行性変性・脱落" },
      { id: "als_c4", text: "在宅療養移行：人工呼吸器・胃瘻造設後の地域生活継続" },
    ],
    pathophysiology: [
      { id: "als_p1", text: "上位運動ニューロン障害→痙縮・腱反射亢進・病的反射", causeIds: ["als_c1","als_c3"] },
      { id: "als_p2", text: "下位運動ニューロン障害→筋萎縮・筋力低下・線維束性収縮", causeIds: ["als_c1","als_c3"] },
      { id: "als_p3", text: "球麻痺（延髄障害）→構音・嚥下・呼吸障害", causeIds: ["als_p1","als_p2"] },
      { id: "als_p4", text: "呼吸筋麻痺→換気不全→人工呼吸器依存", causeIds: ["als_p2","als_p3"] },
      { id: "als_p5", text: "眼球運動・感覚・膀胱直腸機能は比較的保たれる（四閉症候群）", causeIds: ["als_p1","als_p2"] },
    ],
    symptoms: [
      { id: "als_s1", text: "四肢筋力低下・筋萎縮（上肢から始まる場合が多い）", pathoIds: ["als_p2"] },
      { id: "als_s2", text: "構音障害・失声（コミュニケーション手段の喪失）", pathoIds: ["als_p3"] },
      { id: "als_s3", text: "嚥下障害・誤嚥・胃瘻（PEG）による栄養管理", pathoIds: ["als_p3"] },
      { id: "als_s4", text: "呼吸不全・人工呼吸器（NPPV/TPPV）依存", pathoIds: ["als_p4"] },
      { id: "als_s5", text: "ADL全介助（移動・体位変換・排泄・清潔）", pathoIds: ["als_p1","als_p2"] },
      { id: "als_s6", text: "褥瘡リスク（安静臥床・低栄養・知覚障害なし）", pathoIds: ["als_p2"] },
      { id: "als_s7", text: "コミュニケーション障害（文字盤・視線入力機器の活用）", pathoIds: ["als_p2","als_p3"] },
      { id: "als_s8", text: "介護者（家族）の身体的・心理的・経済的負担", pathoIds: ["als_p4","als_p5"] },
    ],
    gordonPatterns: [
      { id: "als_g1", patternNo: 1, pattern: "健康知覚－健康管理", description: "在宅療養における医療機器管理（人工呼吸器・吸引・胃瘻）の家族への教育と支援体制構築", symptomIds: ["als_s3","als_s4"] },
      { id: "als_g2", patternNo: 2, pattern: "栄養－代謝", description: "嚥下障害・胃瘻による栄養管理、栄養状態・皮膚統合性の維持", symptomIds: ["als_s3","als_s6"] },
      { id: "als_g3", patternNo: 4, pattern: "活動－運動", description: "進行性の筋力低下・麻痺による全ADL介助、廃用予防・体位管理", symptomIds: ["als_s1","als_s5"] },
      { id: "als_g4", patternNo: 8, pattern: "役割－関係", description: "コミュニケーション障害による家族・社会との関係変化、意思疎通手段の確保", symptomIds: ["als_s2","als_s7"] },
      { id: "als_g5", patternNo: 10, pattern: "コーピング－ストレス耐性", description: "進行性・不可逆的な疾患経過に対する患者・家族の心理的適応と意思決定支援", symptomIds: ["als_s8"] },
      { id: "als_g6", patternNo: 11, pattern: "価値－信念", description: "人工呼吸器装着・胃瘻造設・延命治療に関するACP（事前ケア計画）と価値観に基づく意思決定", symptomIds: ["als_s4","als_s8"] },
    ],
    nandaDiagnoses: [
      {
        id: "als_n1", code: "00032", label: "非効果的気道浄化", priority: "高",
        definition: "気道から分泌物または閉塞物を除去できない状態（呼吸筋麻痺・球麻痺による排痰困難）",
        gordonIds: ["als_g1"], symptomIds: ["als_s4","als_s3"],
        noc: "呼吸状態：気道の開通性",
        nic: "気道管理（用手的・機械的排痰補助）、吸引管理、人工呼吸器管理、家族への吸引指導"
      },
      {
        id: "als_n2", code: "00085", label: "身体可動性障害", priority: "高",
        definition: "身体または四肢の随意的・意図的な動きが制限されている状態",
        gordonIds: ["als_g3"], symptomIds: ["als_s1","als_s5"],
        noc: "可動性、関節可動域",
        nic: "体位管理（2時間ごとの体位変換）、関節可動域訓練、福祉用具の活用（電動ベッド・車椅子）"
      },
      {
        id: "als_n3", code: "00051", label: "言語的コミュニケーション障害", priority: "高",
        definition: "思考・感情・ニーズを表現する能力が低下または欠如した状態",
        gordonIds: ["als_g4"], symptomIds: ["als_s2","als_s7"],
        noc: "コミュニケーション：表出",
        nic: "コミュニケーション強化（文字盤・視線入力・AAC機器の導入）、言語療法士・福祉専門職との連携"
      },
      {
        id: "als_n4", code: "00249", label: "褥瘡リスク状態", priority: "高",
        definition: "局所的圧力または圧力とずれ力の組み合わせにより皮膚・皮下組織が損傷しやすい状態",
        gordonIds: ["als_g2"], symptomIds: ["als_s6","als_s5"],
        noc: "皮膚統合性：損傷なし",
        nic: "褥瘡予防（体圧分散マットレス・定期的体位変換）、皮膚観察、栄養管理"
      },
      {
        id: "als_n5", code: "00061", label: "介護者役割緊張", priority: "高",
        definition: "家族介護者が24時間の医療的ケア・全介助に伴う介護役割遂行において極度に困難を感じている状態",
        gordonIds: ["als_g5"], symptomIds: ["als_s8"],
        noc: "介護者の健康状態・ウェルビーイング",
        nic: "介護者支援（レスパイト入院・訪問看護・訪問介護の調整）、医療機器操作指導、相談支援専門員との連携"
      },
      {
        id: "als_n6", code: "00083", label: "意思決定葛藤", priority: "高",
        definition: "人工呼吸器・胃瘻・延命治療など相反する価値観を伴う重大な選択における葛藤状態",
        gordonIds: ["als_g6"], symptomIds: ["als_s4","als_s8"],
        noc: "意思決定、価値観の一致",
        nic: "ACP支援（繰り返しの対話・意思確認）、緩和ケアチーム・多職種チームとの連携、家族への情報提供"
      },
    ],
  },

  // ── Phase 2: さらに追加可能 ──
  // parkinson: { id: "parkinson", label: "パーキンソン病（老年）", ... },
  // homeOxygen: { id: "homeOxygen", label: "在宅酸素療法（COPD）", ... },
}
