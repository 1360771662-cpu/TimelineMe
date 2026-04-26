// ======= 全局模态框控制 =======
function openModal(id) {
    document.getElementById(id).style.display = 'flex';
}
function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// ======= 登录模块 =======
function showLoginMethod(type) {
    document.getElementById('login-step-1').style.display = 'none';
    document.getElementById('login-wechat').style.display = 'none';
    document.getElementById('login-phone').style.display = 'none';
    document.getElementById('login-email').style.display = 'none';
    
    document.getElementById('login-' + type).style.display = 'block';
}
function showLoginStep1() {
    document.getElementById('login-step-1').style.display = 'flex';
    document.getElementById('login-wechat').style.display = 'none';
    document.getElementById('login-phone').style.display = 'none';
    document.getElementById('login-email').style.display = 'none';
}
function doFinalLogin(method) {
    document.getElementById('current-user-name').innerText = '九儿永不言败';
    document.getElementById('current-user-avatar').src = 'https://picsum.photos/id/1025/100/100';
    
    document.getElementById('initial-page').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    
    setTimeout(() => {
        alert(`虚拟鉴权成功！您已使用 [${method}] 登录安全环境。`);
        showLoginStep1(); // reset for next time
    }, 100);
}

// ======= 支付模块 =======
function selectPlan(el) {
    document.querySelectorAll('.price-card').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
}
function mockPay(method) {
    let plan = document.querySelector('.price-card.active h4').innerText;
    alert(`正在拉起安全控件...\n\n✅ 支付成功！使用 ${method} 购买了 [${plan}]。\n现在您可以随意生成不限时纪录片。`);
    closeModal('payment-modal');
}

// ======= 时间轴数据模块 =======
let timelineData = [
    {
        id: 9,
        date: "2026-04-26 19:30",
        title: "海鲜丼的治愈时刻",
        meta: "📍 日料店 · 心情：😋",
        text: "一碗被甜虾、海胆、鱼生和酱汁认真铺满的海鲜丼，连旁边的小碟都精致得刚刚好。把忙碌暂时放在桌边，认真吃饭，也认真奖励自己。",
        image: "f2899544bb761259d238e1824fcb0f78.jpg"
    },
    {
        id: 7,
        date: "2024-04-10 18:00",
        title: "秋风飒爽的田间记忆",
        meta: "📍 田野间 · 心情：😊",
        text: "第一次在秋天来到了田野间。",
        thumbnails: [
            "video.mp4#t=0.1",
            "video.mp4#t=0.8",
            "video.mp4#t=2.2",
            "video.mp4#t=4.3"
        ]
    },
    {
        id: 1,
        date: "2022-06-15 14:00",
        title: "毕业季，终于戴上学士帽了！🎓",
        meta: "📍 北京市 · 心情：😊",
        text: "大学四年一眨眼就结束了，今天的毕业礼非常开心，感谢一直陪伴的室友们，愿我们在更高处相见。",
        image: "https://picsum.photos/id/33/800/400"
    },
    {
        id: 2,
        date: "2023-12-31 23:55",
        title: "跨年夜派对，迎接2024",
        meta: "📍 音乐中心 · 心情：🤩",
        text: "烟花很美，许下了新的一年的心愿：暴富、健康、不秃头。",
        image: "https://picsum.photos/id/319/800/400"
    },
    {
        id: 3,
        date: "2023-10-02 09:30",
        title: "全家新疆自驾游，绝美秋日",
        meta: "📍 喀纳斯 · 心情：🤩",
        text: "第一次看到喀纳斯的秋天，满山的金黄和蔚蓝的湖水相互辉映。拍了很多照片和视频记录下这一刻。",
        image: "https://picsum.photos/id/1015/800/400"
    },
    {
        id: 4,
        date: "2022-07-15 08:00",
        title: "拿到第一份实习Offer！",
        meta: "📍 国贸大厦 · 心情：💪",
        text: "面试经过了整整三轮，心脏怦怦跳，但努力没有白费！打工人起航！",
        image: null
    },
    {
        id: 5,
        date: "2021-02-14 20:00",
        title: "大雪纷飞的情人节",
        meta: "📍 街角咖啡店 · 心情：🥰",
        text: "初雪，捧着热拿铁冻得脸红，但我记得那天很温暖。",
        image: "https://picsum.photos/id/1011/800/400"
    },
    {
        id: 8,
        date: "2018-07-20 18:30",
        title: "厦门之旅",
        meta: "📍 厦门 · 心情：🤩",
        text: "高考后的那场毕业旅行终于成了现实。从鼓浪屿的文艺小巷、环岛路的海风，到中山路步行街的夜色，再到下船后被人潮裹挟着往前走的瞬间，这一天的热闹、松弛和少年感都被装进了同一段回忆里。",
        images: [
            "鼓浪屿文艺小巷.jpeg",
            "环岛路.jpeg",
            "人挤人.jpeg",
            "中山路步行街.jpeg"
        ]
    },
    {
        id: 6,
        date: "2018-06-08 17:00",
        title: "高考结束，把书全卖了！",
        meta: "📍 高中宿舍 · 心情：😎",
        text: "三年的卷子垒起来有半个人高，全部以0.5元一斤卖给了大爷，换了顿烧烤钱！狂欢开启！",
        image: "https://picsum.photos/id/20/800/400"
    }
];

function renderTimelineMedia(item) {
    if (item.thumbnails) {
        return `<div style="display:flex; gap:10px; margin-bottom:15px; flex-wrap:wrap;">${item.thumbnails.map(t => `<video src="${t}" preload="metadata" style="width:110px; height:80px; object-fit:cover; border-radius:8px; pointer-events:none; background:#000;"></video>`).join('')}</div>`;
    }

    if (item.images) {
        return `
            <div class="timeline-gallery">
                ${item.images.map(src => `<img src="${src}" class="timeline-gallery-image" alt="${item.title}">`).join('')}
            </div>
        `;
    }

    if (item.isVideo) {
        return `<video src="${item.media}" class="timeline-image" controls></video>`;
    }

    if (item.image) {
        return `<img src="${item.image}" class="timeline-image" alt="${item.title}" onerror="this.style.display='none'; this.insertAdjacentHTML('afterend', '<div class=&quot;timeline-image-missing&quot;>图片待补充：${item.image}</div>');">`;
    }

    return '';
}

function renderTimeline() {
    const container = document.getElementById('timeline-list');
    const keyword = document.getElementById('timeline-search').value.toLowerCase();
    container.innerHTML = ''; // clear

    let filtered = timelineData.filter(item => 
        item.title.toLowerCase().includes(keyword) || 
        item.text.toLowerCase().includes(keyword)
    ).sort((a, b) => new Date(b.date.replace(' ', 'T')) - new Date(a.date.replace(' ', 'T')));

    filtered.forEach(item => {
        const html = `
            <div class="timeline-item" id="item-${item.id}">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-item-header">
                        <div class="timeline-date">${item.date}</div>
                        <div class="timeline-actions">
                            <button class="action-btn" onclick="editMemory(${item.id})">✏️ 编辑</button>
                            <button class="action-btn" onclick="deleteMemory(${item.id})">🗑️ 删除</button>
                        </div>
                    </div>
                    <div class="timeline-title">${item.title}</div>
                    <div class="timeline-text">${item.text}</div>
                    ${renderTimelineMedia(item)}
                    <div class="timeline-meta" style="margin-top: 15px;">${item.meta}</div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function deleteMemory(id) {
    if(confirm('确定要彻底删除这条时间线记录吗？无法恢复！')) {
        timelineData = timelineData.filter(item => item.id !== id);
        renderTimeline();
    }
}

function editMemory(id) {
    const item = timelineData.find(i => i.id === id);
    if(item) {
        document.getElementById('memory-modal-title').innerText = "编辑记忆记录";
        document.getElementById('mem-id').value = item.id;
        document.getElementById('mem-date').value = item.date.replace(' ', 'T');
        document.getElementById('mem-title').value = item.title;
        document.getElementById('mem-text').value = item.text;
        openModal('add-memory-modal');
    }
}

function openAddMemory() {
    document.getElementById('memory-modal-title').innerText = "记录新的闪光点";
    document.getElementById('mem-id').value = "";
    document.getElementById('mem-date').value = "2024-05-20T10:00";
    document.getElementById('mem-title').value = "";
    document.getElementById('mem-text').value = "";
    openModal('add-memory-modal');
}

function submitMemory() {
    const id = document.getElementById('mem-id').value;
    const dateRaw = document.getElementById('mem-date').value;
    const title = document.getElementById('mem-title').value || "无标题记忆";
    const text = document.getElementById('mem-text').value;
    const mood = document.getElementById('mem-mood').value;

    if(!text.trim()) { alert('请至少填写一点日记内容哦～'); return; }

    if (id) {
        // Edit existing
        let obj = timelineData.find(i => i.id == id);
        obj.date = dateRaw.replace('T', ' ');
        obj.title = title;
        obj.text = text;
        obj.meta = `📍 更新位置 · 心情：${mood.split(' ')[0]}`;
    } else {
        // Add new
        const newItem = {
            id: Date.now(),
            date: dateRaw.replace('T', ' '),
            title: title,
            meta: `📍 本地上传 · 心情：${mood.split(' ')[0]}`,
            text: text,
            image: "https://picsum.photos/id/29/800/400"
        };
        timelineData.unshift(newItem); // put at top
    }
    
    renderTimeline();
    closeModal('add-memory-modal');
}


// ======= 纪录片模块 =======
function toggleAsset(el) {
    el.classList.toggle('selected');
}
window.generateMockVideo = function() {
    let count = document.querySelectorAll('.asset-item.selected').length;
    if(count === 0) {
        alert("请至少在右侧选择1个图片/视频素材用于生成纪录片！");
        return;
    }
    alert(`正在提取勾选的 ${count} 个素材节点...\n匹配AI情绪剧本...\n正在服务端渲染画面...`);
    setTimeout(() => {
        alert('✅ 新的回顾短片《成长轨迹：2018 - 2024》已根据你选取的素材生成完毕！');
        document.getElementById('progress-fill').style.width = '0%';
        
        // Hide placeholder and reveal video
        document.getElementById('video-placeholder').style.display = 'none';
        document.getElementById('real-video').style.display = 'block';
        document.getElementById('video-overlay').style.display = 'block';
        document.getElementById('play-btn').style.display = 'flex';
        document.getElementById('real-video').currentTime = 0;
    }, 800);
}


// ======= 初始化运行 =======
document.addEventListener("DOMContentLoaded", () => {
    // Nav logic
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    navItems.forEach(item => {
        if(item.classList.contains('vip-item')) return; 
        item.addEventListener('click', () => {
            navItems.forEach(n => { if(!n.classList.contains('vip-item')) n.classList.remove('active'); });
            views.forEach(v => v.classList.remove('active'));
            item.classList.add('active');
            const targetView = document.getElementById(`view-${item.dataset.target}`);
            if(targetView) targetView.classList.add('active');
        });
    });

    // Render timeline & hook search
    renderTimeline();
    document.getElementById('timeline-search').addEventListener('input', renderTimeline);

    // AI Chat
    const chatInput = document.getElementById('chat-input');
    const btnSend = document.getElementById('btn-send');
    const chatMessages = document.getElementById('chat-messages');
    const chatTitle = document.querySelector('.chat-title');
    const chatStatus = document.querySelector('.chat-status');
    const avatarItems = document.querySelectorAll('.avatar-item');
    const xiamenPrompt = "我18岁那年的厦门之旅有什么遗憾吗？";
    const xiamenReplyLines = [
        "当年只匆匆打卡最美转角、晴天墙，挤在龙头路人潮里吃网红小吃，连日光岩都没敢登顶。",
        "重来一次，我会赶 7 点首班船上岛，避开 9 点后的人潮，沿着福建路、中华路慢慢走，看老别墅的花砖与拱窗，听巷子里隐约的钢琴声。",
        "会在菽庄花园坐一下午，看四十四桥伸进海里，听钢琴博物馆的演奏，而不是拍张照就走。",
        "会登顶日光岩，等一次俯瞰全岛红瓦与碧海的时刻，把鹭岛风光刻进眼里。",
        "你是否还记得当年下船了人潮人涌的场景？"
    ];
    const xiamenCrowdImage = "人挤人.jpeg";
    const personaConfig = {
        "18": {
            title: "正在与「18岁的我」对话",
            status: "已接入 2018 年的历史日记增强 (RAG)",
            intro: "嘿！我是18岁的你。未来的我现在过得好吗？还记得当时我们在日记里写下一定要考上好大学的梦想吗？"
        },
        "22": {
            title: "正在与「22岁的我」对话",
            status: "已接入 2022 年的毕业与实习记忆增强 (RAG)",
            intro: "22岁的这一年，是把校园的终点真正走成下一段人生起点的一年。"
        }
    };
    const internshipPrompt = "那年毕业后的那个暑假你在做什么？";
    const internshipPromptCompact = "那年毕业后的那个暑假你在做什么";
    const internshipReplyLines = [
        "那年暑假，其实我没有让自己停下来。",
        "虽然我已经收到了 Dream school 的 offer。",
        "也准备开始 master 的学习。",
        "但我还是没有松懈自己。",
        "我想先锻炼自己。",
        "也想让自己以后更好地适应职场。",
        "所以我去投了暑期实习。",
        "最后通过了层层筛选。",
        "拿到了实习机会！",
        {
            type: "location",
            name: "国贸大厦",
            label: "位置"
        }
    ];
    let currentAvatar = "18";

    let scriptIndex = 0;
    const aiScript = [
        "那就好！我最近总是担心高考能不能考好。既然你现在已经长大了，大学生活是什么样的啊？",
        "真酷。那现在的我们，做着什么样的工作呢？开心吗？",
        "不管怎样只要你不后悔就好。要记住，无论遇到什么困难，那个无所畏惧的我，会一直给你加油的！",
        "哈哈，先不聊了，我得去背书刷题了。别忘了保持初心哦！"
    ];

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        msgDiv.innerHTML = `<div class="bubble">${text}</div>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addImageMessage(src, sender, alt) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        msgDiv.innerHTML = `
            <div class="bubble media-bubble">
                <img src="${src}" alt="${alt}" class="chat-inline-image">
            </div>
        `;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addLocationMessage(name, sender, label = "位置") {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        msgDiv.innerHTML = `
            <div class="bubble location-bubble">
                <div class="location-card">
                    <div class="location-card-top">
                        <div class="location-pin">📍</div>
                        <div class="location-copy">
                            <div class="location-name">${name}</div>
                            <div class="location-label">${label}</div>
                        </div>
                    </div>
                    <div class="location-map">
                        <span class="location-road"></span>
                        <span class="location-road road-2"></span>
                        <span class="location-dot"></span>
                    </div>
                </div>
            </div>
        `;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addTypingIndicator() {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message ai typing-message';
        msgDiv.innerHTML = `
            <div class="bubble typing-bubble" aria-label="正在输入">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return msgDiv;
    }

    function removeTypingIndicator(indicator) {
        if (indicator && indicator.parentNode) {
            indicator.parentNode.removeChild(indicator);
        }
    }

    function showTypingThen(action, delay = 1000) {
        const indicator = addTypingIndicator();
        setTimeout(() => {
            removeTypingIndicator(indicator);
            action();
        }, delay);
    }

    function normalizeChatText(text) {
        return text.replace(/\s+/g, '');
    }

    function resetChatWithIntro(avatarKey) {
        const persona = personaConfig[avatarKey];
        chatMessages.innerHTML = '';
        chatTitle.innerText = persona.title;
        chatStatus.innerText = persona.status;
        addMessage(persona.intro, 'ai');
    }

    function sendSequentialAiMessages(lines, onComplete) {
        function sendNext(index) {
            if (index >= lines.length) {
                if (typeof onComplete === 'function') onComplete();
                return;
            }

            showTypingThen(() => {
                const line = lines[index];
                if (typeof line === 'string') {
                    addMessage(line, 'ai');
                } else if (line && line.type === 'location') {
                    addLocationMessage(line.name, 'ai', line.label);
                }
                sendNext(index + 1);
            });
        }

        sendNext(0);
    }

    function isXiamenTravelPrompt(text) {
        const normalized = normalizeChatText(text);
        return normalized === normalizeChatText(xiamenPrompt)
            || (normalized.includes('18岁') && normalized.includes('厦门') && normalized.includes('遗憾'))
            || (normalized.includes('厦门之旅') && normalized.includes('遗憾'));
    }

    function isInternshipPrompt(text) {
        const normalized = normalizeChatText(text);
        return normalized === normalizeChatText(internshipPrompt)
            || normalized === normalizeChatText(internshipPromptCompact)
            || (normalized.includes('毕业后') && normalized.includes('暑假') && normalized.includes('做什么'));
    }

    avatarItems.forEach(item => {
        item.addEventListener('click', () => {
            const avatarKey = item.dataset.avatar;
            if (!avatarKey || avatarKey === currentAvatar) return;

            avatarItems.forEach(avatar => avatar.classList.remove('active'));
            item.classList.add('active');
            currentAvatar = avatarKey;
            resetChatWithIntro(avatarKey);
        });
    });

    function handleSend() {
        const userText = chatInput.value.trim();
        if(!userText) return;

        addMessage(userText, 'user');
        chatInput.value = '';

        setTimeout(() => {
            if (currentAvatar === "18" && isXiamenTravelPrompt(userText)) {
                sendSequentialAiMessages(xiamenReplyLines, () => {
                    showTypingThen(() => {
                        addImageMessage(`${xiamenCrowdImage}?v=${Date.now()}`, 'ai', '《人挤人》');
                    });
                });
            } else if (currentAvatar === "22" && isInternshipPrompt(userText)) {
                sendSequentialAiMessages(internshipReplyLines);
            } else if (currentAvatar === "18" && aiScript[scriptIndex]) {
                const reply = aiScript[scriptIndex++];
                showTypingThen(() => addMessage(reply, 'ai'));
            } else if (currentAvatar === "22") {
                showTypingThen(() => addMessage("那年我一边收拾毕业后的新生活，一边逼着自己更快进入职场节奏。你如果想问那个暑假，我可以继续跟你细说。", 'ai'));
            } else if (aiScript[scriptIndex]) {
                const reply = aiScript[scriptIndex++];
                showTypingThen(() => addMessage(reply, 'ai'));
            } else {
                showTypingThen(() => addMessage("由于语料限制，18岁的我已经聊完啦。去补充更多记录给我吧。", 'ai'));
            }
        }, 800);
    }
    btnSend.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') handleSend(); });

    // Video play simulation
    const playBtn = document.getElementById('play-btn');
    const progressFill = document.getElementById('progress-fill');
    const realVideo = document.getElementById('real-video');
    const overlay = document.getElementById('video-overlay');

    playBtn.addEventListener('click', () => {
        if (realVideo.paused) {
            realVideo.play();
            playBtn.style.display = 'none';
            overlay.style.display = 'none';
        }
    });

    realVideo.addEventListener('timeupdate', () => {
        if(realVideo.duration) {
            const p = (realVideo.currentTime / realVideo.duration) * 100;
            progressFill.style.width = p + '%';
        }
    });

    realVideo.addEventListener('ended', () => {
        playBtn.style.display = 'flex';
        overlay.style.display = 'block';
    });
});
