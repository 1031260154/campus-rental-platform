// ==================== 全局变量 ====================
let currentPage = 1;
const pageSize = 8;
let currentCategory = 'all';
let categories = [];
let currentGoods = null;
let selectedGoodsItem = null;

// 轮播图相关变量
let currentSlide = 0;
let carouselInterval = null;
const slideCount = 3;

// API 基础地址（根据实际后端地址修改）
const API_BASE_URL = 'http://localhost:8080';

// 静态演示数据（后端未接通时自动启用）
const STATIC_CATEGORIES = [
    { id: 1, name: '正装' },
    { id: 2, name: '学士服' },
    { id: 3, name: '礼服' },
    { id: 4, name: '晚礼服' },
    { id: 5, name: '演出服' },
    { id: 6, name: '职业装' },
    { id: 7, name: '休闲装' },
    { id: 8, name: '配饰' }
];

const STATIC_GOODS = [
    {
        id: 101,
        categoryId: 1,
        name: '男士面试正装',
        description: '经典修身西装三件套，适合面试、答辩、比赛展示等正式场合。',
        deposit: 300,
        rent: 15,
        stock: 12,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        material: '聚酯纤维混纺',
        scenes: ['面试', '答辩', '比赛'],
        highlights: ['挺括有型', '版型修身', '百搭领带'],
        notice: '建议提前1天预约，可到店试穿。',
        imageText: '👔'
    },
    {
        id: 102,
        categoryId: 6,
        name: '女士职业套装',
        description: '气质通勤套装，剪裁利落，适合面试、实习、商务活动。',
        deposit: 350,
        rent: 18,
        stock: 9,
        sizes: ['S', 'M', 'L', 'XL'],
        material: '抗皱西装面料',
        scenes: ['面试', '实习', '商务'],
        highlights: ['气质干练', '显瘦版型', '抗皱易打理'],
        notice: '如搭配衬衫可联系客服备注。',
        imageText: '👚'
    },
    {
        id: 103,
        categoryId: 2,
        name: '学士服套装',
        description: '毕业季热门学士服，含学位帽与披肩，适合毕业拍照与典礼。',
        deposit: 200,
        rent: 20,
        stock: 20,
        sizes: ['S', 'M', 'L', 'XL'],
        material: '垂坠礼服面料',
        scenes: ['毕业典礼', '拍照'],
        highlights: ['版型挺括', '拍照出片', '套装齐全'],
        notice: '毕业季建议尽早预定。',
        imageText: '🎓'
    },
    {
        id: 104,
        categoryId: 4,
        name: '香槟色晚礼服',
        description: '轻奢感晚礼服，适合主持、晚会、年会等重要场合。',
        deposit: 800,
        rent: 50,
        stock: 4,
        sizes: ['S', 'M', 'L'],
        material: '缎面+网纱',
        scenes: ['晚会', '主持', '年会'],
        highlights: ['高级质感', '闪耀舞台', '收腰显气质'],
        notice: '礼服面料娇贵，请避免尖锐物勾丝。',
        imageText: '👰'
    },
    {
        id: 105,
        categoryId: 3,
        name: '黑色小礼服',
        description: '简约大方的小礼服，适合约会、聚会、主持活动。',
        deposit: 500,
        rent: 32,
        stock: 6,
        sizes: ['S', 'M', 'L'],
        material: '高密针织',
        scenes: ['聚会', '主持', '约会'],
        highlights: ['经典百搭', '显瘦显高', '舒适亲肤'],
        notice: '支持搭配首饰配件租赁。',
        imageText: '👗'
    },
    {
        id: 106,
        categoryId: 5,
        name: '舞台演出服',
        description: '亮片舞台服，适合社团演出、主持、晚会表演。',
        deposit: 260,
        rent: 28,
        stock: 7,
        sizes: ['M', 'L', 'XL'],
        material: '亮片布料',
        scenes: ['表演', '社团活动', '晚会'],
        highlights: ['上镜吸睛', '舞台效果佳', '细节精致'],
        notice: '演出服建议轻拿轻放。',
        imageText: '🎭'
    },
    {
        id: 107,
        categoryId: 7,
        name: '校园休闲西装外套',
        description: '轻商务休闲风，适合路演、分享会、日常拍摄。',
        deposit: 180,
        rent: 16,
        stock: 10,
        sizes: ['M', 'L', 'XL'],
        material: '棉质混纺',
        scenes: ['路演', '拍摄', '日常'],
        highlights: ['轻松百搭', '不挑场景', '舒适透气'],
        notice: '适合作为轻正式穿搭。',
        imageText: '👖'
    },
    {
        id: 108,
        categoryId: 8,
        name: '领结配饰套装',
        description: '含领结、口袋巾等配件，适合正装搭配和活动展示。',
        deposit: 80,
        rent: 8,
        stock: 15,
        sizes: ['均码'],
        material: '涤纶',
        scenes: ['正装搭配', '比赛展示'],
        highlights: ['提升精致感', '多色可选', '轻松搭配'],
        notice: '配饰支持和正装一起下单。',
        imageText: '👒'
    }
];

function isDetailPage() {
    return window.location.pathname.endsWith('detail.html');
}

function getCategoryName(categoryId) {
    const found = STATIC_CATEGORIES.find(item => item.id === Number(categoryId));
    return found ? found.name : '服装';
}

function saveGoodsToSession(item) {
    try {
        sessionStorage.setItem('selectedGoodsItem', JSON.stringify(item));
    } catch (e) {
        console.warn('sessionStorage 不可用:', e);
    }
}

function getStoredGoods() {
    try {
        const raw = sessionStorage.getItem('selectedGoodsItem');
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function getGoodsById(id) {
    return STATIC_GOODS.find(item => String(item.id) === String(id));
}

// ==================== 轮播图功能 ====================
function initCarousel() {
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');
    if (!items.length || !indicators.length) return;

    function showSlide(index) {
        items.forEach(item => item.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));
        items[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        showSlide((currentSlide + 1) % slideCount);
    }

    function prevSlide() {
        showSlide((currentSlide - 1 + slideCount) % slideCount);
    }

    function startAutoPlay() {
        stopAutoPlay();
        carouselInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
        if (carouselInterval) clearInterval(carouselInterval);
    }

    const nextBtn = document.getElementById('nextSlide');
    const prevBtn = document.getElementById('prevSlide');
    if (nextBtn) nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
    });
    if (prevBtn) prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        prevSlide();
        startAutoPlay();
    });

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoPlay();
            showSlide(index);
            startAutoPlay();
        });
    });

    const carousel = document.getElementById('carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
    }

    startAutoPlay();
}

// ==================== 搜索功能 ====================
function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    if (!searchBtn || !searchInput) return;

    function performSearch() {
        const keyword = searchInput.value.trim();
        currentPage = 1;
        getGoodsList(1, currentCategory, keyword);
        scrollToSection('goods');
        showToast(keyword ? `已筛选关键词：${keyword}` : '已显示全部商品');
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
}

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        question.addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) otherItem.classList.remove('active');
            });
            item.classList.toggle('active');
        });
    });
}

function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) backToTopBtn.classList.add('show');
        else backToTopBtn.classList.remove('show');
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function initNavbarScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        else header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    });
}

// ==================== 数据获取 ====================
async function getCategories() {
    const loading = document.getElementById('loading');
    const goodsGrid = document.getElementById('goodsGrid');
    const errorMessage = document.getElementById('errorMessage');
    const emptyState = document.getElementById('emptyState');

    try {
        if (loading) loading.style.display = 'flex';
        if (goodsGrid) goodsGrid.innerHTML = '';
        if (errorMessage) errorMessage.style.display = 'none';
        if (emptyState) emptyState.style.display = 'none';

        if (!window.axios) throw new Error('axios unavailable');
        const response = await axios.get(`${API_BASE_URL}/api/goods/categories`, { timeout: 2000 });
        if (response.data.code === 200) {
            categories = response.data.data.categories;
        } else {
            throw new Error(response.data.msg || '获取分类失败');
        }
    } catch (error) {
        categories = STATIC_CATEGORIES;
        console.warn('分类接口不可用，已切换静态数据:', error.message || error);
    } finally {
        renderCategories();
        await getGoodsList(1, currentCategory);
        if (loading) loading.style.display = 'none';
    }
}

async function getGoodsList(page, categoryId = 'all', keyword = '') {
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('errorMessage');
    const emptyState = document.getElementById('emptyState');
    try {
        if (loading) loading.style.display = 'flex';
        if (errorMessage) errorMessage.style.display = 'none';
        if (emptyState) emptyState.style.display = 'none';

        let items = [];
        let total = 0;

        if (window.axios) {
            try {
                const params = { page, size: pageSize };
                if (categoryId !== 'all') params.categoryId = categoryId;
                const response = await axios.get(`${API_BASE_URL}/api/goods/list`, { params, timeout: 2000 });
                if (response.data.code === 200) {
                    currentGoods = response.data.data;
                    currentPage = page;
                    renderGoodsList(currentGoods.items);
                    renderPagination(currentGoods.total);
                    return;
                }
            } catch (e) {
                console.warn('商品接口不可用，已切换静态数据:', e.message || e);
            }
        }

        let filtered = [...STATIC_GOODS];
        if (categoryId !== 'all') filtered = filtered.filter(item => Number(item.categoryId) === Number(categoryId));
        if (keyword) {
            const q = keyword.toLowerCase();
            filtered = filtered.filter(item =>
                item.name.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                getCategoryName(item.categoryId).toLowerCase().includes(q)
            );
        }

        total = filtered.length;
        const start = (page - 1) * pageSize;
        items = filtered.slice(start, start + pageSize);
        currentGoods = { items, total };
        currentPage = page;

        renderGoodsList(items);
        renderPagination(total);
    } catch (error) {
        console.error('获取商品列表失败:', error);
        showError('加载失败，请刷新重试');
    } finally {
        if (loading) loading.style.display = 'none';
    }
}

async function applyRental(itemId) {
    const size = document.getElementById('sizeSelect')?.value || 'M';
    const days = parseInt(document.getElementById('rentalDays')?.value, 10) || 1;

    try {
        if (window.axios) {
            try {
                const response = await axios.post(`${API_BASE_URL}/api/rent/apply`, { itemId, size, days }, { timeout: 2000 });
                if (response.data.code === 200) {
                    showToast('租赁申请成功！');
                    closeRentalModal();
                    await getGoodsList(currentPage, currentCategory);
                    return;
                }
            } catch (e) {
                console.warn('租赁接口不可用，已执行静态演示流程:', e.message || e);
            }
        }

        showToast(`已提交静态演示订单：${selectedGoodsItem?.name || '商品'} / ${size} / ${days}天`);
        closeRentalModal();
    } catch (error) {
        console.error('租赁申请失败:', error);
        showError('租赁申请失败，请重试');
    }
}

// ==================== 渲染函数 ====================
function renderCategories() {
    const container = document.getElementById('categoryTabs');
    if (!container) return;
    container.innerHTML = '';

    const allButton = document.createElement('button');
    allButton.className = `category-tab ${currentCategory === 'all' ? 'active' : ''}`;
    allButton.textContent = '全部';
    allButton.dataset.id = 'all';
    allButton.onclick = () => handleCategoryClick('all');
    container.appendChild(allButton);

    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = `category-tab ${String(currentCategory) === String(category.id) ? 'active' : ''}`;
        button.textContent = category.name;
        button.dataset.id = category.id;
        button.onclick = () => handleCategoryClick(category.id);
        container.appendChild(button);
    });
}

function renderGoodsList(items) {
    const grid = document.getElementById('goodsGrid');
    const emptyState = document.getElementById('emptyState');
    const pagination = document.getElementById('pagination');
    if (!grid) return;

    if (!items || items.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        if (pagination) pagination.style.display = 'none';
        grid.innerHTML = '';
        return;
    }

    if (emptyState) emptyState.style.display = 'none';
    grid.innerHTML = '';

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'goods-card';
        card.onclick = () => handleGoodsClick(item);

        const icon = item.imageText || getCategoryIcon(item.categoryId);
        let stockClass = 'in-stock';
        let stockText = `库存充足 (${item.stock})`;
        let buttonDisabled = '';

        if (item.stock === 0) {
            stockClass = 'out-stock';
            stockText = '暂时缺货';
            buttonDisabled = 'disabled';
        } else if (item.stock < 3) {
            stockClass = 'low-stock';
            stockText = `库存紧张 (${item.stock})`;
        }

        card.innerHTML = `
            <div class="goods-image">${icon}</div>
            <div class="goods-content">
                <h3 class="goods-name" title="${item.name}">${item.name}</h3>
                <p class="goods-description">${item.description || '优质服装，精心挑选'}</p>
                <div class="goods-info">
                    <span class="goods-deposit">押金: <span class="price">¥${item.deposit}</span></span>
                    <span class="goods-rent">¥${item.rent}/天</span>
                </div>
                <p class="goods-stock ${stockClass}">${stockText}</p>
                <div class="goods-actions-row">
                    <button class="goods-detail-btn" onclick="event.stopPropagation(); goToDetail(${item.id})">查看详情</button>
                    <button class="goods-action" ${buttonDisabled} onclick="event.stopPropagation(); openRentalModal(${item.id})">
                        ${item.stock > 0 ? '立即租赁' : '暂无库存'}
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function renderPagination(total) {
    const pagination = document.getElementById('pagination');
    const prevButton = document.getElementById('prevPage');
    const nextButton = document.getElementById('nextPage');
    const paginationPages = document.getElementById('paginationPages');
    if (!pagination || !prevButton || !nextButton || !paginationPages) return;

    const totalPages = Math.ceil(total / pageSize);
    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }

    pagination.style.display = 'flex';
    paginationPages.innerHTML = '';

    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) paginationPages.appendChild(createPageButton(1, '«'));
    for (let i = startPage; i <= endPage; i++) paginationPages.appendChild(createPageButton(i, i));
    if (endPage < totalPages) paginationPages.appendChild(createPageButton(totalPages, '»'));

    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
}

function createPageButton(pageNum, displayText) {
    const btn = document.createElement('button');
    btn.className = `pagination-page ${pageNum === currentPage ? 'active' : ''}`;
    btn.textContent = displayText;
    if (pageNum !== currentPage) btn.onclick = () => handlePageClick(pageNum);
    return btn;
}

// ==================== 事件处理函数 ====================
function handleCategoryClick(categoryId) {
    currentCategory = categoryId;
    currentPage = 1;

    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.remove('active');
        if (String(tab.dataset.id) === String(categoryId)) tab.classList.add('active');
    });

    const keyword = document.getElementById('searchInput')?.value.trim() || '';
    getGoodsList(currentPage, currentCategory, keyword);
}

function handlePageClick(pageNum) {
    currentPage = pageNum;
    const keyword = document.getElementById('searchInput')?.value.trim() || '';
    getGoodsList(currentPage, currentCategory, keyword);
}

function handleGoodsClick(item) {
    goToDetail(item.id, item);
}

function goToDetail(itemId, itemData) {
    const item = itemData || (currentGoods?.items || STATIC_GOODS).find(goods => goods.id === itemId) || getGoodsById(itemId);
    if (item) saveGoodsToSession(item);
    window.location.href = `detail.html?id=${itemId}`;
}

// ==================== 弹窗相关函数 ====================
function openRentalModal(itemId) {
    const items = currentGoods?.items?.length ? currentGoods.items : STATIC_GOODS;
    const item = items.find(goods => goods.id === itemId) || getGoodsById(itemId);
    if (!item) return;

    selectedGoodsItem = item;
    const rentalInfo = document.getElementById('rentalInfo');
    if (!rentalInfo) return;

    rentalInfo.innerHTML = `
        <div class="rental-info-item"><span>商品名称</span><span><strong>${item.name}</strong></span></div>
        <div class="rental-info-item"><span>商品描述</span><span>${item.description || '优质服装，精心挑选'}</span></div>
        <div class="rental-info-item"><span>押金</span><span>¥${item.deposit}</span></div>
        <div class="rental-info-item"><span>租金</span><span>¥${item.rent}/天</span></div>
        <div class="rental-info-item"><span>库存</span><span>${item.stock}</span></div>
    `;

    const rentalDaysInput = document.getElementById('rentalDays');
    const sizeSelect = document.getElementById('sizeSelect');
    if (rentalDaysInput) rentalDaysInput.value = 1;
    if (sizeSelect) {
        const sizes = item.sizes || ['M'];
        sizeSelect.innerHTML = sizes.map(size => `<option value="${size}" ${size === 'M' ? 'selected' : ''}>${size}</option>`).join('');
    }

    updateTotalPrice();
    document.getElementById('rentalModal')?.classList.add('show');
}

function closeRentalModal() {
    document.getElementById('rentalModal')?.classList.remove('show');
    selectedGoodsItem = null;
}

function updateTotalPrice() {
    const days = parseInt(document.getElementById('rentalDays')?.value, 10) || 1;
    const rent = selectedGoodsItem ? selectedGoodsItem.rent : 0;
    const totalPrice = days * rent;
    const totalPriceNode = document.getElementById('totalPrice');
    if (totalPriceNode) totalPriceNode.textContent = `¥${totalPrice}`;
}

// ==================== 详情页 ====================
function initDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const stored = getStoredGoods();
    const item = (stored && String(stored.id) === String(id)) ? stored : getGoodsById(id);

    const container = document.getElementById('detailPageContent');
    if (!container) return;

    if (!item) {
        container.innerHTML = `
            <div class="detail-empty">
                <div class="detail-empty-icon">👔</div>
                <h2>未找到该商品</h2>
                <p>可能是链接无效，或该商品暂未上架。</p>
                <a class="btn btn-primary" href="index.html">返回首页</a>
            </div>
        `;
        return;
    }

    saveGoodsToSession(item);

    const stockText = item.stock > 3 ? `库存充足（${item.stock}）` : item.stock > 0 ? `库存紧张（${item.stock}）` : '暂时缺货';
    const stockClass = item.stock > 3 ? 'in-stock' : item.stock > 0 ? 'low-stock' : 'out-stock';

    container.innerHTML = `
        <div class="detail-layout">
            <div class="detail-visual">
                <div class="detail-emoji">${item.imageText || getCategoryIcon(item.categoryId)}</div>
                <div class="detail-tags">
                    ${(item.highlights || []).map(tag => `<span class="detail-tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="detail-info-panel">
                <div class="detail-breadcrumb"><a href="index.html">首页</a> / <span>${getCategoryName(item.categoryId)}</span> / <strong>${item.name}</strong></div>
                <h1 class="detail-title">${item.name}</h1>
                <p class="detail-desc">${item.description}</p>
                <div class="detail-price-box">
                    <div><span class="detail-price">¥${item.rent}</span><span class="detail-price-unit">/天</span></div>
                    <div class="detail-deposit">押金 ¥${item.deposit}</div>
                </div>
                <div class="detail-meta-grid">
                    <div class="detail-meta-item"><span>分类</span><strong>${getCategoryName(item.categoryId)}</strong></div>
                    <div class="detail-meta-item"><span>库存</span><strong class="goods-stock ${stockClass}">${stockText}</strong></div>
                    <div class="detail-meta-item"><span>尺码</span><strong>${(item.sizes || []).join(' / ')}</strong></div>
                    <div class="detail-meta-item"><span>面料</span><strong>${item.material || '优质面料'}</strong></div>
                    <div class="detail-meta-item"><span>适用场景</span><strong>${(item.scenes || []).join('、')}</strong></div>
                    <div class="detail-meta-item"><span>租赁说明</span><strong>${item.notice || '请按时归还'}</strong></div>
                </div>
                <div class="detail-actions">
                    <button class="btn btn-primary" onclick="openRentalModal(${item.id})" ${item.stock === 0 ? 'disabled' : ''}>立即租赁</button>
                    <button class="btn btn-secondary" onclick="goBackToList()">返回列表</button>
                </div>
            </div>
        </div>
        <div class="detail-extra-section">
            <div class="detail-section-card">
                <h3>商品亮点</h3>
                <ul class="detail-bullet-list">
                    ${(item.highlights || []).map(point => `<li>${point}</li>`).join('')}
                </ul>
            </div>
            <div class="detail-section-card">
                <h3>适合场景</h3>
                <ul class="detail-bullet-list">
                    ${(item.scenes || []).map(scene => `<li>${scene}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    mountDetailRentalModal();
}

function mountDetailRentalModal() {
    if (document.getElementById('detailRentalModal')) return;

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'detailRentalModal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>租赁申请</h3>
                <button class="modal-close" type="button" onclick="closeDetailRentalModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="rental-info" id="detailRentalInfo"></div>
                <div class="form-group">
                    <label>选择尺码</label>
                    <select id="detailSizeSelect" class="form-input"></select>
                </div>
                <div class="form-group">
                    <label>租赁天数</label>
                    <input type="number" id="detailRentalDays" value="1" min="1" max="30" class="form-input">
                    <small class="form-hint">最多可租赁30天</small>
                </div>
                <div class="total-price">
                    <span>总租金：</span>
                    <span class="price" id="detailTotalPrice">¥0</span>
                    <small class="price-note">（不含押金）</small>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" type="button" onclick="closeDetailRentalModal()">取消</button>
                <button class="btn btn-primary" type="button" onclick="confirmDetailRental()">确认租赁</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
        if (e.target.id === 'detailRentalModal') closeDetailRentalModal();
    });

    document.getElementById('detailRentalDays')?.addEventListener('input', updateDetailTotalPrice);
}

function openDetailRentalModal(itemId) {
    const item = getGoodsById(itemId) || getStoredGoods();
    if (!item) return;
    selectedGoodsItem = item;

    const info = document.getElementById('detailRentalInfo');
    const sizeSelect = document.getElementById('detailSizeSelect');
    if (info) {
        info.innerHTML = `
            <div class="rental-info-item"><span>商品名称</span><span><strong>${item.name}</strong></span></div>
            <div class="rental-info-item"><span>押金</span><span>¥${item.deposit}</span></div>
            <div class="rental-info-item"><span>租金</span><span>¥${item.rent}/天</span></div>
        `;
    }
    if (sizeSelect) {
        sizeSelect.innerHTML = (item.sizes || ['M']).map(size => `<option value="${size}">${size}</option>`).join('');
    }
    const daysInput = document.getElementById('detailRentalDays');
    if (daysInput) daysInput.value = 1;

    updateDetailTotalPrice();
    document.getElementById('detailRentalModal')?.classList.add('show');
}

function updateDetailTotalPrice() {
    const days = parseInt(document.getElementById('detailRentalDays')?.value, 10) || 1;
    const rent = selectedGoodsItem ? selectedGoodsItem.rent : 0;
    const node = document.getElementById('detailTotalPrice');
    if (node) node.textContent = `¥${days * rent}`;
}

function closeDetailRentalModal() {
    document.getElementById('detailRentalModal')?.classList.remove('show');
}

function confirmDetailRental() {
    const size = document.getElementById('detailSizeSelect')?.value || 'M';
    const days = parseInt(document.getElementById('detailRentalDays')?.value, 10) || 1;
    showToast(`已提交静态演示订单：${selectedGoodsItem?.name || '商品'} / ${size} / ${days}天`);
    closeDetailRentalModal();
}

function goBackToList() {
    window.location.href = 'index.html#goods';
}

// ==================== 工具函数 ====================
function getCategoryIcon(categoryId) {
    const iconMap = { 1: '👔', 2: '🎓', 3: '👗', 4: '👰', 5: '🎭', 6: '👚', 7: '👖', 8: '👒' };
    return iconMap[categoryId] || '👔';
}

function showError(message) {
    const errorElement = document.getElementById('errorMessage');
    if (!errorElement) return;
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    setTimeout(() => { errorElement.style.display = 'none'; }, 3000);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function animateNumbers() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const targetText = stat.dataset.original || stat.textContent;
        stat.dataset.original = targetText;
        const targetNumber = parseInt(targetText.replace(/[^0-9]/g, ''), 10);
        const suffix = targetText.replace(/[0-9]/g, '');
        let currentNumber = 0;
        const increment = targetNumber / 50;
        const interval = 2000 / 50;

        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= targetNumber) {
                currentNumber = targetNumber;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(currentNumber).toLocaleString() + suffix;
        }, interval);
    });
}

function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            e.target.classList.add('active');
            const href = e.target.getAttribute('href');
            if (href && href.startsWith('#')) scrollToSection(href.substring(1));
        });
    });
}

// ==================== 页面初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    if (isDetailPage()) {
        initDetailPage();
        return;
    }

    initCarousel();
    initSearch();
    initFAQ();
    initBackToTop();
    initNavbarScroll();
    initNavigation();
    getCategories();

    document.getElementById('prevPage')?.addEventListener('click', () => {
        if (currentPage > 1) handlePageClick(currentPage - 1);
    });

    document.getElementById('nextPage')?.addEventListener('click', () => {
        if (currentGoods && currentPage < Math.ceil(currentGoods.total / pageSize)) handlePageClick(currentPage + 1);
    });

    document.getElementById('closeModal')?.addEventListener('click', closeRentalModal);
    document.getElementById('cancelRental')?.addEventListener('click', closeRentalModal);
    document.getElementById('confirmRental')?.addEventListener('click', () => {
        if (selectedGoodsItem) applyRental(selectedGoodsItem.id);
    });
    document.getElementById('rentalDays')?.addEventListener('input', updateTotalPrice);

    document.getElementById('rentalModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'rentalModal') closeRentalModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeRentalModal();
            closeDetailRentalModal();
        }
    });

    let statsAnimated = false;
    window.addEventListener('scroll', () => {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection && !statsAnimated) {
            const rect = statsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                animateNumbers();
                statsAnimated = true;
            }
        }
    });
});

// ==================== 全局函数暴露（供HTML调用） ====================
window.scrollToSection = scrollToSection;
window.openRentalModal = openRentalModal;
window.goToDetail = goToDetail;
window.goBackToList = goBackToList;
window.openDetailRentalModal = openDetailRentalModal;
window.closeDetailRentalModal = closeDetailRentalModal;
window.confirmDetailRental = confirmDetailRental;
