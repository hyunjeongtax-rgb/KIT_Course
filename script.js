const blogPosts = [
    {
        id: 1,
        title: "2024년 귀속 종합소득세 신고, 이것만은 꼭 챙기세요!",
        excerpt: "올해 종합소득세 신고 시 주의해야 할 개정 세법과 절세 팁을 총정리했습니다. 프리랜서와 개인사업자라면 필독!",
        category: "tax-return",
        categoryName: "종합소득세",
        date: "2024. 04. 15",
        author: "현정택스",
        img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        title: "소규모 법인을 위한 부가가치세 신고 가이드",
        excerpt: "복잡한 법인 부가가치세, 쉽고 정확하게 신고하는 방법을 안내해 드립니다. 가산세 폭탄 피하는 노하우 공개.",
        category: "vat",
        categoryName: "부가가치세",
        date: "2024. 03. 22",
        author: "현정택스",
        img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        title: "달라진 연말정산, 13월의 월급 만들기 프로젝트",
        excerpt: "공제 항목이 어떻게 바뀌었을까요? 놓치기 쉬운 소득공제 및 세액공제 항목들을 꼼꼼하게 짚어드립니다.",
        category: "year-end",
        categoryName: "연말정산",
        date: "2023. 12. 10",
        author: "현정택스",
        img: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 4,
        title: "다주택자 양도소득세 중과 배제 연장 의미는?",
        excerpt: "부동산 시장의 큰 이슈인 다주택자 양도소득세 중과 배제 조치가 연장되었습니다. 이에 따른 절세 전략을 알아봅니다.",
        category: "capital-gains",
        categoryName: "양도소득세",
        date: "2024. 02. 05",
        author: "현정택스",
        img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 5,
        title: "프리랜서(3.3%) 종합소득세 환급 많이 받는 꿀팁",
        excerpt: "단순경비율과 기준경비율의 차이, 그리고 장부 기장이 유리한 경우를 분석하여 환급액을 극대화하는 방법을 소개합니다.",
        category: "tax-return",
        categoryName: "종합소득세",
        date: "2024. 05. 01",
        author: "현정택스",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 6,
        title: "간이과세자 부가가치세 신고, 홈택스로 쉽게 하기",
        excerpt: "간이과세자를 위한 홈택스 전자신고 매뉴얼. 세무서 방문 없이 집에서 간편하게 부가세 신고를 마치는 방법.",
        category: "vat",
        categoryName: "부가가치세",
        date: "2024. 01. 15",
        author: "현정택스",
        img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const blogGrid = document.getElementById('blog-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // 1. Theme Toggle Logic
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        body.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        if (newTheme === 'dark') {
            body.setAttribute('data-theme', 'dark');
        } else {
            body.removeAttribute('data-theme');
        }
        
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }

    // 2. Render Posts
    function renderPosts(filter) {
        blogGrid.innerHTML = '';
        
        let filteredPosts = blogPosts;
        if (filter !== 'all') {
            filteredPosts = blogPosts.filter(post => post.category === filter);
        }

        if (filteredPosts.length === 0) {
            blogGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--secondary-color); padding: 2rem;">선택한 카테고리의 글이 없습니다.</p>';
            return;
        }

        filteredPosts.forEach((post, index) => {
            const delay = index * 0.1;
            const card = document.createElement('article');
            card.className = 'blog-card';
            card.style.animationDelay = `${delay}s`;
            
            card.innerHTML = `
                <div class="blog-image" style="background-image: url('${post.img}')"></div>
                <div class="blog-content">
                    <div>
                        <span class="blog-category">${post.categoryName}</span>
                        <h2 class="blog-title">${post.title}</h2>
                        <p class="blog-excerpt">${post.excerpt}</p>
                    </div>
                    <div class="blog-meta">
                        <span><i class="fa-regular fa-user"></i> ${post.author}</span>
                        <span><i class="fa-regular fa-calendar"></i> ${post.date}</span>
                    </div>
                </div>
            `;
            blogGrid.appendChild(card);
        });
    }

    // 3. Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Render filtered posts
            const filter = btn.getAttribute('data-filter');
            renderPosts(filter);
        });
    });

    // Initial render
    renderPosts('all');
});
