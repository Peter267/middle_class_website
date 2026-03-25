document.addEventListener('DOMContentLoaded', () => {
    // 菜单汉堡按钮逻辑
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            // Toggle Navigation
            nav.classList.toggle('nav-active');

            // Burger Animation
            burger.classList.toggle('toggle');
        });
    }

    const buildCertificateImage = (title, subtitle) => {
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850">
                <defs>
                    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#f7fcff" />
                        <stop offset="100%" stop-color="#e2f1ff" />
                    </linearGradient>
                    <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#0f7bff" />
                        <stop offset="100%" stop-color="#11b6a4" />
                    </linearGradient>
                </defs>
                <rect x="0" y="0" width="1200" height="850" fill="url(#bg)" />
                <rect x="38" y="38" width="1124" height="774" rx="24" fill="none" stroke="url(#line)" stroke-width="8" />
                <text x="600" y="188" text-anchor="middle" font-size="68" font-family="Microsoft YaHei, SimHei" fill="#123a6e" font-weight="700">奖状</text>
                <text x="600" y="278" text-anchor="middle" font-size="34" font-family="Microsoft YaHei, SimHei" fill="#2f4a70">八年（3）班 荣誉证书</text>
                <line x1="330" y1="320" x2="870" y2="320" stroke="#2d7bce" stroke-width="2" opacity="0.45" />
                <text x="600" y="418" text-anchor="middle" font-size="40" font-family="Microsoft YaHei, SimHei" fill="#11325e" font-weight="700">${title}</text>
                <text x="600" y="486" text-anchor="middle" font-size="28" font-family="Microsoft YaHei, SimHei" fill="#385273">${subtitle}</text>
                <text x="870" y="680" text-anchor="middle" font-size="26" font-family="Microsoft YaHei, SimHei" fill="#2f4a70">八年（3）班 班委会</text>
                <text x="870" y="722" text-anchor="middle" font-size="22" font-family="Microsoft YaHei, SimHei" fill="#58708f">2026年</text>
                <circle cx="938" cy="660" r="72" fill="none" stroke="#de4f5d" stroke-width="8" opacity="0.8" />
                <text x="938" y="670" text-anchor="middle" font-size="26" font-family="Microsoft YaHei, SimHei" fill="#de4f5d" font-weight="700">班级印章</text>
            </svg>
        `;
        return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
    };

    // 内置的数据，避免 fetch 引发跨域问题
    const data = {
        "activities": [
            {
                "id": 1,
                "title": "秋季田径运动会",
                "description": "在校秋季田径运动会上，我班同学奋力拼搏，斩获了总分第二名的优异成绩，充分展现了团结协作的精神。",
                "content": "<p>2023年10月的金秋时节，校级田径运动会如期举行。我班同学在赛前进行了为期一个月的刻苦训练。</p><p>在此次运动会中，张三同学在男子100米短跑中一马当先，勇夺桂冠。李四和王五在男子接力赛中与其他班级展开了激烈的角逐，极大地鼓舞了班级的士气。这不仅展现了我们在体育方面的卓越实力，也深刻诠释了班级强大的凝聚力与集体荣誉感。</p>",
                "image": "https://images.unsplash.com/photo-1526676037777-05a232554f77?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "alt": "秋季运动会"
            },
            {
                "id": 2,
                "title": "植物园春游拓展",
                "description": "繁花似锦的四月，全班前往植物园开展了别开生面的素质拓展活动，增进了同学间的友谊。",
                "content": "<p>为了缓解高三紧张的学习压力，四月中旬，我们在班主任的带领下，包车前往市植物园进行了为期半天的春游与素质拓展。</p><p>在活动中，同学们分为四个小组，分别参与了“定向寻宝”、“无敌风火轮”以及“信任背摔”等趣味拓展项目。在游戏中，我们抛开烦恼，纵情欢笑，并在团队协作中增进了对彼此的信任与理解。这次活动不仅锻炼了身体，也让我们的心更紧密地连在一起。</p>",
                "image": "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "alt": "春游与拓展"
            },
            {
                "id": 3,
                "title": "校园科技文化节",
                "description": "我班科技小组在“绿色中国”创新发明比赛中，凭借出色的环保装置荣获特等奖。",
                "content": "<p>本届校园科技文化节以“科技创新、驱动未来”为主题。我班的物理课代表赵六携其团队展示了一款名为“智能太阳能净水装置”的发明。</p><p>该装置融合了物理、化学的跨学科知识，通过微型光伏面板驱动循环净化系统。在评委展示环节，小组成员逻辑清晰地讲解了设计理念及应用前景，赢得了全场评委的一致好评，最终从全校三十余个小组中脱颖而出，摘得特等奖。这极大地激发了我班同学对科学探究的热情。</p>",
                "image": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                "alt": "科技文化节"
            }
        ],
        "honors": [
            {
                "icon": "🏆",
                "title": "2023-2024学年 校级先进班集体",
                "description": "表彰我班在学风建设、纪律卫生等方面的杰出表现。"
            },
            {
                "icon": "🥇",
                "title": "“五四”青年节合唱比赛 一等奖",
                "description": "凭借一首《彩虹》，打动了全校师生，揽获桂冠。"
            },
            {
                "icon": "🎖️",
                "title": "市级优秀团支部",
                "description": "团支部积极开展志愿服务活动，荣获市级表彰。"
            }
        ]
    };

    // 渲染活动
    const activitiesList = document.getElementById('activities-list');
    if (activitiesList && data.activities) {
        activitiesList.innerHTML = data.activities.map(activity => `
            <div class="card clickable" data-id="${activity.id}">
                <img src="${activity.image}" alt="${activity.alt}">
                <div class="card-content">
                    <h3>${activity.title}</h3>
                    <p>${activity.description}</p>
                </div>
            </div>
        `).join('');

        // 绑定模态框逻辑
        const modal = document.getElementById('activity-modal');
        const closeBtn = document.querySelector('.close-btn');
        const modalTitle = document.getElementById('modal-title');
        const modalImage = document.getElementById('modal-image');
        const modalBody = document.getElementById('modal-body');

        if (modal) {
            // 点击卡片打开模态框
            const cards = document.querySelectorAll('.card.clickable');
            cards.forEach(card => {
                card.addEventListener('click', function() {
                    const activityId = parseInt(this.getAttribute('data-id'));
                    const activity = data.activities.find(a => a.id === activityId);
                    
                    if (activity) {
                        modalTitle.textContent = activity.title;
                        modalImage.src = activity.image;
                        modalImage.alt = activity.alt;
                        // 内容优先级：详细内容 > 简介
                        modalBody.innerHTML = activity.content || `<p>${activity.description}</p>`;
                        
                        modal.classList.add('show');
                    }
                });
            });

            // 点击关闭按钮关闭
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('show');
            });

            // 点击外部关闭
            window.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        }
    }

    // 渲染荣誉
    const honorsList = document.getElementById('honors-list');
    if (honorsList && data.honors) {
        const honorsWithCertificate = data.honors.map((honor) => ({
            ...honor,
            certificateImage: honor.certificateImage || buildCertificateImage(honor.title, honor.description)
        }));

        honorsList.innerHTML = honorsWithCertificate.map((honor, index) => `
            <div class="honor-item">
                <div class="honor-icon">${honor.icon}</div>
                <div class="honor-details">
                    <h4>${honor.title}</h4>
                    <p>${honor.description}</p>
                </div>
                <div class="honor-action">
                    <button class="view-certificate-btn" type="button" data-index="${index}">查看奖状</button>
                </div>
            </div>
        `).join('');

        let certificateModal = document.getElementById('honor-certificate-modal');
        if (!certificateModal) {
            certificateModal = document.createElement('div');
            certificateModal.id = 'honor-certificate-modal';
            certificateModal.className = 'modal';
            certificateModal.innerHTML = `
                <div class="modal-content honor-modal-content">
                    <span class="close-btn" id="honor-close-btn">&times;</span>
                    <img id="honor-certificate-image" src="" alt="荣誉奖状">
                    <h3 id="honor-certificate-title"></h3>
                </div>
            `;
            document.body.appendChild(certificateModal);
        }

        const certificateImage = document.getElementById('honor-certificate-image');
        const certificateTitle = document.getElementById('honor-certificate-title');
        const honorCloseBtn = document.getElementById('honor-close-btn');

        const honorButtons = document.querySelectorAll('.view-certificate-btn');
        honorButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const index = Number(button.getAttribute('data-index'));
                const selectedHonor = honorsWithCertificate[index];
                if (!selectedHonor) {
                    return;
                }

                certificateImage.src = selectedHonor.certificateImage;
                certificateTitle.textContent = selectedHonor.title;
                certificateModal.classList.add('show');
            });
        });

        if (honorCloseBtn) {
            honorCloseBtn.addEventListener('click', () => {
                certificateModal.classList.remove('show');
            });
        }

        certificateModal.addEventListener('click', (event) => {
            if (event.target === certificateModal) {
                certificateModal.classList.remove('show');
            }
        });
    }
});