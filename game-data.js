window.TAOYUAN_GAME_DATA = {
  fragments: [
    {
      id: "f01",
      title: "缘溪行",
      quote: "晋太元中，武陵人捕鱼为业。缘溪行，忘路之远近。",
      meaning: "故事从“沿溪而行”开始，写出渔人无意间迷路，为后文误入桃源埋下伏笔。"
    },
    {
      id: "f02",
      title: "落英缤纷",
      quote: "夹岸数百步，中无杂树，芳草鲜美，落英缤纷。",
      meaning: "桃林纯净、美丽、与世隔绝，像一道通向理想世界的门。"
    },
    {
      id: "f03",
      title: "仿佛若有光",
      quote: "林尽水源，便得一山。山有小口，仿佛若有光。",
      meaning: "微光提示桃源入口，也制造了从现实进入理想境界的神秘感。"
    },
    {
      id: "f04",
      title: "豁然开朗",
      quote: "复行数十步，豁然开朗。",
      meaning: "“豁然”写出视野忽然开阔，也写出心境突然明亮。"
    },
    {
      id: "f05",
      title: "良田美池",
      quote: "土地平旷，屋舍俨然，有良田、美池、桑竹之属。",
      meaning: "这是桃源自然与生活环境的总体描写，呈现安定富足。"
    },
    {
      id: "f06",
      title: "怡然自乐",
      quote: "黄发垂髫，并怡然自乐。",
      meaning: "老人和孩子都安乐自在，突出桃源社会的和谐。"
    },
    {
      id: "f07",
      title: "避秦时乱",
      quote: "自云先世避秦时乱，率妻子邑人来此绝境。",
      meaning: "桃源人的先祖为躲避战乱而来，反映了作者对现实动荡的感受。"
    },
    {
      id: "f08",
      title: "不足为外人道",
      quote: "此中人语云：不足为外人道也。",
      meaning: "桃源人不愿被外界打扰，暗示理想社会与现实世界之间的紧张。"
    },
    {
      id: "f09",
      title: "处处志之",
      quote: "既出，得其船，便扶向路，处处志之。",
      meaning: "渔人试图留下标记，把桃源纳入现实秩序，却为后文“遂迷”埋下伏笔。"
    },
    {
      id: "f10",
      title: "不复得路",
      quote: "寻向所志，遂迷，不复得路。",
      meaning: "桃源不可再得，留下真实与理想之间的悠长余味。"
    }
  ],

  notes: [
    {
      id: "n01",
      title: "桃源的“真”",
      body: "游戏不急着判断桃源是否真实存在，而引导玩家观察它为什么被写得可望而不可即。"
    },
    {
      id: "n02",
      title: "理想社会",
      body: "桃源中没有官府压迫和战乱惊扰，人与人之间保持自然、平等、朴素的关系。"
    },
    {
      id: "n03",
      title: "避世与入世",
      body: "渔人的好奇、太守的寻找、桃源人的守秘，构成了外部世界与理想世界的冲突。"
    },
    {
      id: "n04",
      title: "结尾余韵",
      body: "刘子骥寻找未果，使故事不被简单关闭，而是成为一代代读者心中的追问。"
    }
  ],

  endings: [
    {
      id: "historian",
      title: "史官之笔",
      condition: "收集全部残简，信任值达到 8，并见过刘子骥章节",
      body: "你带走的不是桃源的位置，而是一卷完整的理解：战乱中的人为何向往安宁，现实中的人为何追寻理想。陶先生的身影在桃花雨中淡去，只留一句：记之者，亦守之者。"
    },
    {
      id: "keeper",
      title: "守秘之人",
      condition: "信任值达到 7，且没有执意帮助标记归途",
      body: "你没有把桃源变成可被丈量的地图。多年以后，溪水声仍会在梦里响起，你知道有些美好正因被尊重而长久。"
    },
    {
      id: "lost",
      title: "迷失归途",
      condition: "信任值低于 4，或执意把桃源告知外界",
      body: "你沿着旧标记一再寻觅，却只看见雾气吞没溪岸。桃花落在水面，又很快漂远。你终于明白，桃源不属于急切占有它的人。"
    },
    {
      id: "half-scroll",
      title: "半卷桃花",
      condition: "完成主线但残简未收集齐",
      body: "你记得桃林的颜色，也记得村人的笑声，只是还有几处文义像雾中山影。半卷竹简尚有余白，等你再入溪流。"
    }
  ],

  chapters: [
    {
      id: "stream",
      indexLabel: "第一章",
      title: "溪行忘路",
      subtitle: "武陵溪上，雾气渐深",
      bg: "assets/images/bg_stream.webp",
      ambient: ["petals", "water", "mist"],
      characters: [
        {
          id: "fisherman",
          name: "渔人",
          image: "assets/images/char_fisherman.webp",
          side: "left"
        }
      ],
      dialogue: [
        { speaker: "渔人", text: "今日溪水比往常更静。你看那一线桃色，像是从山里流出来的。" },
        { speaker: "你", text: "我们已经走了很远吗？我好像记不得来路了。" },
        { speaker: "渔人", text: "《记》中说“缘溪行，忘路之远近”。先别慌，顺水而行，也许会有别的发现。" }
      ],
      hotspots: [
        {
          id: "boat",
          label: "木舟",
          icon: "舟",
          x: 24,
          y: 68,
          collect: "f01",
          note: "木舟轻轻碰着水岸，你想起开篇的渔人并非有意寻找桃源，而是误入。"
        },
        {
          id: "watermark",
          label: "溪痕",
          icon: "水",
          x: 62,
          y: 74,
          note: "溪水把方向感冲淡，也把故事从现实推向未知。"
        }
      ],
      quiz: {
        title: "沿溪而行",
        quote: "缘溪行，忘路之远近。",
        question: "这里的“缘”是什么意思？",
        type: "choice",
        options: [
          { text: "沿着", correct: true, explanation: "“缘”在这里是“沿着、顺着”的意思，写渔人顺溪前行。" },
          { text: "缘分", correct: false, explanation: "现代汉语中常说“缘分”，但原文这里是动词，指沿着溪流走。" },
          { text: "因为", correct: false, explanation: "“因为”可作“缘由”理解，但不符合这句的语境。" }
        ],
        rewardFragment: "f01",
        trustCorrect: 1
      }
    },
    {
      id: "peach-forest",
      indexLabel: "第二章",
      title: "桃林尽头",
      subtitle: "夹岸数百步，中无杂树",
      bg: "assets/images/bg_peach_forest.webp",
      ambient: ["petals", "water"],
      characters: [
        {
          id: "fisherman",
          name: "渔人",
          image: "assets/images/char_fisherman.webp",
          side: "right"
        }
      ],
      dialogue: [
        { speaker: "你", text: "这里没有别的树，只有桃花。花瓣落下来，连溪水都变亮了。" },
        { speaker: "渔人", text: "“芳草鲜美，落英缤纷。”这不是普通山林，像是有人把春天藏在这里。" },
        { speaker: "你", text: "若桃林有尽头，尽头会是什么？" }
      ],
      hotspots: [
        {
          id: "fallen-petals",
          label: "落花",
          icon: "花",
          x: 42,
          y: 58,
          collect: "f02",
          note: "“落英”指落下的花瓣，不是英俊的人，也不是果实。"
        },
        {
          id: "pure-trees",
          label: "桃树",
          icon: "桃",
          x: 76,
          y: 44,
          noteId: "n01",
          note: "中无杂树的桃林带有象征意味：越纯净，越像通向另一个世界。"
        }
      ],
      quiz: {
        title: "落英缤纷",
        quote: "芳草鲜美，落英缤纷。",
        question: "“落英”在句中指什么？",
        type: "choice",
        options: [
          { text: "落下的花瓣", correct: true, explanation: "“英”可指花，句中“落英”就是飘落的桃花。" },
          { text: "掉落的英雄", correct: false, explanation: "这是现代字面误读，文中写的是桃林景象。" },
          { text: "成熟的果实", correct: false, explanation: "上下文是桃花林，重点是花瓣纷飞，而不是果实。" }
        ],
        rewardFragment: "f02",
        trustCorrect: 1
      }
    },
    {
      id: "cave-mouth",
      indexLabel: "第三章",
      title: "山有小口",
      subtitle: "林尽水源，仿佛若有光",
      bg: "assets/images/bg_cave_mouth.webp",
      ambient: ["petals", "cave"],
      characters: [
        {
          id: "fisherman",
          name: "渔人",
          image: "assets/images/char_fisherman.webp",
          side: "left"
        }
      ],
      dialogue: [
        { speaker: "渔人", text: "桃林到这里忽然止住，水源旁竟有一座山。" },
        { speaker: "你", text: "洞口很小，可里面像有光。" },
        { speaker: "渔人", text: "若要进去，先把原文的路理清。路窄，句意不能乱。" }
      ],
      hotspots: [
        {
          id: "cave-light",
          label: "微光",
          icon: "光",
          x: 50,
          y: 43,
          collect: "f03",
          note: "“仿佛若有光”不是强光，而是若隐若现的亮，吊起读者的好奇。"
        },
        {
          id: "bamboo-lamp",
          label: "竹灯",
          icon: "灯",
          x: 32,
          y: 70,
          note: "竹灯照见石壁上的水痕，也照见渔人继续探索的念头。"
        }
      ],
      quiz: {
        title: "入洞顺序",
        quote: "初极狭，才通人。复行数十步，豁然开朗。",
        question: "按原文进入桃源的空间变化排序。",
        type: "sequence",
        options: [
          { text: "初极狭", order: 1 },
          { text: "才通人", order: 2 },
          { text: "复行数十步", order: 3 },
          { text: "豁然开朗", order: 4 }
        ],
        explanation: "先写洞口极窄，只容一人通过；再走数十步，空间突然开阔。",
        rewardFragment: "f03",
        trustCorrect: 1
      }
    },
    {
      id: "open-land",
      indexLabel: "第四章",
      title: "豁然开朗",
      subtitle: "良田美池，桑竹之属",
      bg: "assets/images/bg_taoyuan_panorama.webp",
      ambient: ["petals", "sun"],
      characters: [
        {
          id: "a-heng",
          name: "阿蘅",
          image: "assets/images/char_aheng.webp",
          side: "right"
        }
      ],
      dialogue: [
        { speaker: "你", text: "洞外竟是这样开阔的地方，田地、池塘、竹林都在阳光里。" },
        { speaker: "阿蘅", text: "客人从山外来？莫怕。这里的人日出而作，日落而息。" },
        { speaker: "你", text: "这就是“豁然开朗”吗？像从一口小窗望见整个春天。" }
      ],
      hotspots: [
        {
          id: "fields",
          label: "良田",
          icon: "田",
          x: 38,
          y: 64,
          collect: "f05",
          note: "平旷土地和整齐屋舍，是桃源安定生活的基础。"
        },
        {
          id: "pond",
          label: "美池",
          icon: "池",
          x: 70,
          y: 66,
          collect: "f04",
          noteId: "n02",
          note: "景物描写不是摆设，它们共同构成一个安居乐业的理想空间。"
        }
      ],
      quiz: {
        title: "豁然开朗",
        quote: "复行数十步，豁然开朗。",
        question: "“豁然开朗”最准确的意思是？",
        type: "choice",
        options: [
          { text: "眼前突然变得开阔明亮", correct: true, explanation: "既写空间变化，也带来心境上的惊喜。" },
          { text: "天气突然放晴", correct: false, explanation: "句子重点不是天气，而是从狭窄洞穴进入开阔世界。" },
          { text: "人物忽然明白道理", correct: false, explanation: "现代也可形容想通了，但原文这里首先写空间豁然开阔。" }
        ],
        rewardFragment: "f04",
        trustCorrect: 1
      }
    },
    {
      id: "village",
      indexLabel: "第五章",
      title: "村中相见",
      subtitle: "黄发垂髫，并怡然自乐",
      bg: "assets/images/bg_village_courtyard.webp",
      ambient: ["petals", "sun"],
      characters: [
        {
          id: "elder",
          name: "桃源老者",
          image: "assets/images/char_elder.webp",
          side: "left"
        },
        {
          id: "child",
          name: "村中孩童",
          image: "assets/images/char_child.webp",
          side: "right"
        }
      ],
      dialogue: [
        { speaker: "桃源老者", text: "远客既来，便到家中坐坐。粗茶淡饭，莫嫌简慢。" },
        { speaker: "村中孩童", text: "阿翁说，山外来的客人要先听鸡鸣，再喝桃花酿。" },
        { speaker: "你", text: "这里的老人和孩子都很自在，像从未被战火惊扰过。" }
      ],
      hotspots: [
        {
          id: "wine-table",
          label: "酒食",
          icon: "酒",
          x: 48,
          y: 70,
          collect: "f06",
          note: "“设酒杀鸡作食”表现桃源人待客热情，也让故事有生活温度。"
        },
        {
          id: "children",
          label: "垂髫",
          icon: "童",
          x: 78,
          y: 57,
          note: "“垂髫”指小孩垂下来的头发，后来常用来指儿童。"
        }
      ],
      quiz: {
        title: "黄发垂髫",
        quote: "黄发垂髫，并怡然自乐。",
        question: "“黄发垂髫”分别代指什么人？",
        type: "choice",
        options: [
          { text: "老人和小孩", correct: true, explanation: "“黄发”借指老人，“垂髫”借指儿童。" },
          { text: "黄头发的人和披发的人", correct: false, explanation: "这里使用借代，不是单纯描写发色或发型。" },
          { text: "村长和客人", correct: false, explanation: "句子写全村老幼安乐，不是特定两个人。" }
        ],
        rewardFragment: "f06",
        trustCorrect: 1
      }
    },
    {
      id: "history",
      indexLabel: "第六章",
      title: "避秦往事",
      subtitle: "乃不知有汉，无论魏晋",
      bg: "assets/images/bg_elder_house.webp",
      ambient: ["lamp", "mist"],
      characters: [
        {
          id: "elder",
          name: "桃源老者",
          image: "assets/images/char_elder.webp",
          side: "left"
        }
      ],
      dialogue: [
        { speaker: "桃源老者", text: "先世避秦时乱，携妻子邑人来此。山一合，外世便远了。" },
        { speaker: "你", text: "所以你们不知道后来有汉，也不知道魏晋？" },
        { speaker: "桃源老者", text: "战乱与朝代之名，于我们只像山外雷声。听见了，也不愿再回去。" }
      ],
      hotspots: [
        {
          id: "old-scroll",
          label: "旧谱",
          icon: "简",
          x: 38,
          y: 52,
          collect: "f07",
          note: "“妻子”在古文中指妻子和儿女，不只现代意义上的配偶。"
        },
        {
          id: "timeline",
          label: "年代表",
          icon: "史",
          x: 68,
          y: 55,
          note: "秦以后有汉，汉以后又有魏晋。桃源隔绝太久，才“不知有汉”。"
        }
      ],
      quiz: {
        title: "无论魏晋",
        quote: "乃不知有汉，无论魏晋。",
        question: "这里的“无论”是什么意思？",
        type: "choice",
        options: [
          { text: "更不必说", correct: true, explanation: "古文“无论”常作“不要说、更不必说”讲。" },
          { text: "没有讨论", correct: false, explanation: "这是现代语感，不能套回原文。" },
          { text: "无论如何", correct: false, explanation: "原句不是表示让步，而是层层说明他们与外界隔绝。" }
        ],
        rewardFragment: "f07",
        trustCorrect: 1
      }
    },
    {
      id: "secret",
      indexLabel: "第七章",
      title: "此中人语云",
      subtitle: "不足为外人道也",
      bg: "assets/images/bg_secret_gate.webp",
      ambient: ["petals", "mist"],
      characters: [
        {
          id: "a-heng",
          name: "阿蘅",
          image: "assets/images/char_aheng.webp",
          side: "right"
        },
        {
          id: "elder",
          name: "桃源老者",
          image: "assets/images/char_elder.webp",
          side: "left"
        }
      ],
      dialogue: [
        { speaker: "阿蘅", text: "你若离开，山路会记得你的脚步，但未必愿意记得别人的。" },
        { speaker: "桃源老者", text: "此中人语云：不足为外人道也。" },
        { speaker: "你", text: "我明白。桃源不是一件可以炫耀的奇物。" }
      ],
      hotspots: [
        {
          id: "stone-gate",
          label: "山门",
          icon: "门",
          x: 50,
          y: 42,
          collect: "f08",
          noteId: "n03",
          note: "守秘不是小气，而是他们对平静生活的自我保护。"
        },
        {
          id: "promise-ribbon",
          label: "桃枝",
          icon: "誓",
          x: 72,
          y: 62,
          choice: {
            prompt: "阿蘅递来一枝桃花。你愿意答应不把桃源告诉外人吗？",
            yes: { text: "收下桃枝，郑重守秘", trust: 2, flag: "keptSecret", toast: "桃源信任提升：你选择守护这份安宁。" },
            no: { text: "先不答应，我还想告诉世人", trust: -2, flag: "toldOutside", toast: "桃源信任下降：村人眼中的光淡了一些。" }
          }
        }
      ],
      quiz: {
        title: "不足为外人道",
        quote: "不足为外人道也。",
        question: "这句话表现桃源人怎样的态度？",
        type: "choice",
        options: [
          { text: "不希望外界打扰桃源生活", correct: true, explanation: "他们经历避乱而来，更珍惜不被外界侵扰的安宁。" },
          { text: "看不起外面的人", correct: false, explanation: "原文没有轻视意味，重点是保护生活秩序。" },
          { text: "想让渔人马上带兵来", correct: false, explanation: "这与“不可对外人说”的叮嘱相反。" }
        ],
        rewardFragment: "f08",
        trustCorrect: 1
      }
    },
    {
      id: "marks",
      indexLabel: "第八章",
      title: "处处志之",
      subtitle: "离开桃源，标记归途",
      bg: "assets/images/bg_return_marks.webp",
      ambient: ["water", "mist"],
      characters: [
        {
          id: "fisherman",
          name: "渔人",
          image: "assets/images/char_fisherman.webp",
          side: "left"
        }
      ],
      dialogue: [
        { speaker: "渔人", text: "船还在。若在岸边刻几处记号，日后也许能再来。" },
        { speaker: "你", text: "可村人刚叮嘱过我们。" },
        { speaker: "渔人", text: "人心总难免好奇。记号刻下去，桃源会不会因此改变？" }
      ],
      hotspots: [
        {
          id: "mark-tree",
          label: "树痕",
          icon: "志",
          x: 44,
          y: 47,
          collect: "f09",
          choice: {
            prompt: "渔人准备在树上做标记。你要怎么做？",
            yes: { text: "帮他记下路线", trust: -2, flag: "helpedMark", toast: "你帮忙做了标记，桃花林的雾更浓了。" },
            no: { text: "劝他不要打扰桃源", trust: 2, flag: "refusedMark", toast: "你劝住了渔人，溪水声安静下来。" }
          }
        },
        {
          id: "old-boat",
          label: "旧船",
          icon: "舟",
          x: 72,
          y: 72,
          note: "“扶向路”的“扶”有沿着、顺着的意思。"
        }
      ],
      quiz: {
        title: "处处志之",
        quote: "便扶向路，处处志之。",
        question: "“志”在这里应怎样理解？",
        type: "choice",
        options: [
          { text: "做标记", correct: true, explanation: "这里的“志”作动词，指留下标记。" },
          { text: "志向", correct: false, explanation: "“志向”是名词义，原文语境是沿路标记。" },
          { text: "记住在心里", correct: false, explanation: "渔人是“处处”做外在标记，不只是心里记忆。" }
        ],
        rewardFragment: "f09",
        trustCorrect: 1
      }
    },
    {
      id: "search",
      indexLabel: "第九章",
      title: "太守寻源",
      subtitle: "寻向所志，遂迷",
      bg: "assets/images/bg_magistrate_search.webp",
      ambient: ["mist", "water"],
      characters: [
        {
          id: "official",
          name: "太守使者",
          image: "assets/images/char_official.webp",
          side: "right"
        }
      ],
      dialogue: [
        { speaker: "太守使者", text: "太守闻之，遣我等随你寻找。你说的标记在何处？" },
        { speaker: "你", text: "明明就在这片岸上，可水痕、树影、石纹全变了。" },
        { speaker: "太守使者", text: "若世上真有如此地方，为何偏偏不让人找到？" }
      ],
      hotspots: [
        {
          id: "lost-mark",
          label: "消失的标记",
          icon: "迷",
          x: 54,
          y: 50,
          collect: "f10",
          note: "越想以权力和地图固定桃源，桃源越像雾一样散去。"
        },
        {
          id: "official-scroll",
          label: "文书",
          icon: "令",
          x: 77,
          y: 60,
          note: "太守代表现实秩序。桃源一旦被纳入这种秩序，便可能不再是桃源。"
        }
      ],
      quiz: {
        title: "遂迷",
        quote: "寻向所志，遂迷，不复得路。",
        question: "“遂迷”的“遂”是什么意思？",
        type: "choice",
        options: [
          { text: "于是，就", correct: true, explanation: "“遂”常表示事情接着发生，可译为“于是、就”。" },
          { text: "完成", correct: false, explanation: "现代有“遂愿”的用法，但这里不是“完成”的意思。" },
          { text: "追赶", correct: false, explanation: "句中不是动作“追赶”，而是叙述结果：于是迷路。" }
        ],
        rewardFragment: "f10",
        trustCorrect: 1
      }
    },
    {
      id: "liu-ziji",
      indexLabel: "第十章",
      title: "南阳刘子骥",
      subtitle: "未果，寻病终",
      bg: "assets/images/bg_liu_ziji.webp",
      ambient: ["petals", "mist", "sun"],
      characters: [
        {
          id: "tao",
          name: "陶先生之影",
          image: "assets/images/char_tao_shadow.webp",
          side: "left"
        }
      ],
      dialogue: [
        { speaker: "陶先生之影", text: "南阳刘子骥，高尚士也。闻之，欣然规往。" },
        { speaker: "你", text: "他找到了吗？" },
        { speaker: "陶先生之影", text: "未果，寻病终。后遂无问津者。可你已经知道，桃源不只在路尽头，也在人的愿望里。" }
      ],
      hotspots: [
        {
          id: "unfinished-map",
          label: "未竟地图",
          icon: "卷",
          x: 46,
          y: 60,
          noteId: "n04",
          note: "刘子骥的失败让故事保留开放性：越不可得，越值得追问。"
        },
        {
          id: "shadow-peach",
          label: "桃花影",
          icon: "思",
          x: 70,
          y: 44,
          note: "若桃源只是幻想，它为何能让那么多人相信？若它真实存在，又为何不能再找到？"
        }
      ],
      quiz: {
        title: "问津",
        quote: "后遂无问津者。",
        question: "“问津”在文中的意思最接近哪一项？",
        type: "choice",
        options: [
          { text: "探访、寻求路径", correct: true, explanation: "“津”本指渡口，“问津”引申为探询道路或尝试寻访。" },
          { text: "询问价钱", correct: false, explanation: "“津”不是钱币或价格，原文语境是寻找桃源。" },
          { text: "请求喝水", correct: false, explanation: "这里不是“津液”的意思，而是渡口、道路的引申义。" }
        ],
        rewardNote: "n04",
        trustCorrect: 1
      }
    }
  ]
};
