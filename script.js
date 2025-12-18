// Data Definitions (Safe for most allergy babies - check individual allergens)
// Avoiding: Wheat (mostly), Egg, Milk, Nuts, Seafood (mostly)
// Focusing on: Rice, Corn, Potato, Pork, Chicken, Beef, Vegetables

// Allergens tags: 'wheat', 'egg', 'milk', 'nuts', 'seafood', 'soy', 'beef', 'chicken', 'pork', 'corn'

const staples = [
    { name: "小米粥", recipe: "小米洗净，加水煮烂，适合养胃。", allergens: [] },
    { name: "大米粥", recipe: "大米洗净，加水熬煮至软烂。", allergens: [] },
    { name: "红薯粥", recipe: "大米加切块红薯一起熬煮。", allergens: [] },
    { name: "南瓜粥", recipe: "大米加切块南瓜一起熬煮，自带甜味。", allergens: [] },
    { name: "玉米糊", recipe: "新鲜玉米打碎或玉米面熬成糊。", allergens: ['corn'] },
    { name: "软米饭", recipe: "比平时多加一点水，煮出的饭更软糯。", allergens: [] },
    { name: "土豆泥", recipe: "土豆蒸熟压成泥，可加少量橄榄油。", allergens: [] },
    { name: "山药粥", recipe: "山药去皮切块，和大米同煮。", allergens: [] },
    { name: "胡萝卜米糊", recipe: "胡萝卜蒸熟打泥，混入米糊。", allergens: [] },
    { name: "紫薯粥", recipe: "紫薯去皮切块，和大米同煮。", allergens: [] },
    { name: "青菜碎粥", recipe: "青菜焯水切碎，起锅前加入白粥。", allergens: [] },
    { name: "肉末粥", recipe: "瘦肉焯水剁碎，炒熟后加入粥里同煮。", allergens: ['pork'] },
    { name: "藜麦饭", recipe: "藜麦提前浸泡，和大米混合蒸熟。", allergens: [] },
    { name: "米饼", recipe: "剩米饭加少量淀粉煎成小饼。", allergens: [] },
    { name: "发糕(大米版)", recipe: "大米粉加酵母发酵蒸熟。", allergens: [] },
    { name: "红豆饭", recipe: "红豆提前浸泡煮软，再和大米同煮。", allergens: [] },
    { name: "黑米粥", recipe: "黑米需提前浸泡一晚，煮至软烂。", allergens: [] },
    { name: "燕麦粥", recipe: "纯燕麦片加水煮软。", allergens: ['wheat'] }, // Oats often cross-contaminated or considered gluten-like
    { name: "双色薯泥", recipe: "红薯紫薯分别蒸熟压泥，摆盘。", allergens: [] },
    { name: "蔬菜细面(米面)", recipe: "使用纯米制作的面条，煮软加蔬菜。", allergens: [] } // Explicitly rice noodles
];

const dishes = [
    { name: "清蒸胡萝卜片", recipe: "胡萝卜切片蒸熟，淋少许核桃油。", allergens: ['nuts'] },
    { name: "水煮西兰花", recipe: "西兰花切小朵，焯水煮软。", allergens: [] },
    { name: "土豆炖牛肉粒", recipe: "牛肉切小粒炖烂，加入土豆块同煮。", allergens: ['beef'] },
    { name: "清炒西葫芦", recipe: "西葫芦去皮切片，少油清炒。", allergens: [] },
    { name: "肉末蒸冬瓜", recipe: "冬瓜切片，铺上调味肉末蒸熟。", allergens: ['pork'] },
    { name: "香菇油菜碎", recipe: "香菇油菜焯水切碎，混匀。", allergens: [] },
    { name: "清蒸南瓜", recipe: "老南瓜切块蒸熟。", allergens: [] },
    { name: "白萝卜炖肉", recipe: "白萝卜切块，和猪肉一起炖烂。", allergens: ['pork'] },
    { name: "番茄猪肝泥", recipe: "猪肝去腥煮熟打泥，加番茄汁。", allergens: ['pork'] },
    { name: "菠菜猪肉丸", recipe: "菠菜焯水切碎，混入肉糜煮丸子。", allergens: ['pork'] },
    { name: "清炒藕片", recipe: "莲藕切片，焯水后少油快炒。", allergens: [] },
    { name: "蒸茄子", recipe: "茄子去皮切条蒸熟，淋少许酱油(注意成分)。", allergens: ['soy'] },
    { name: "黄瓜鸡丁", recipe: "鸡胸肉切丁滑熟，加黄瓜丁同炒。", allergens: ['chicken'] },
    { name: "彩椒炒肉丝", recipe: "彩椒切丝，瘦肉切丝同炒。", allergens: ['pork'] },
    { name: "清蒸鲈鱼(去刺)", recipe: "鲈鱼清蒸，小心去刺，只给鱼肉。", allergens: ['seafood'] },
    { name: "豌豆玉米粒", recipe: "豌豆玉米焯水煮熟。", allergens: ['corn'] },
    { name: "山药木耳炒肉", recipe: "山药切片，木耳泡发切丝，加肉片炒。", allergens: ['pork'] },
    { name: "娃娃菜炖豆腐", recipe: "娃娃菜切段，和豆腐同炖(确认不过敏大豆)。", allergens: ['soy'] },
    { name: "胡萝卜炒肉", recipe: "胡萝卜切丝炒软，加肉丝。", allergens: ['pork'] },
    { name: "蒜蓉空心菜", recipe: "空心菜摘嫩叶，蒜蓉清炒。", allergens: [] },
    { name: "清蒸鸡腿肉", recipe: "鸡腿去骨切块，加姜片清蒸。", allergens: ['chicken'] },
    { name: "番茄炒花菜", recipe: "花菜焯水，番茄炒出汁加入花菜。", allergens: [] },
    { name: "丝瓜炒肉", recipe: "丝瓜去皮切滚刀块，加肉片炒。", allergens: ['pork'] },
    { name: "凉拌秋葵", recipe: "秋葵焯水煮熟，切段凉拌。", allergens: [] },
    { name: "芹菜炒牛肉", recipe: "芹菜切丁，牛肉切末同炒。", allergens: ['beef'] },
    { name: "芦笋虾仁", recipe: "芦笋去皮切段，虾仁去线(确认不过敏海鲜)。", allergens: ['seafood'] },
    { name: "板栗烧鸡", recipe: "板栗去皮，鸡块炖煮至软烂。", allergens: ['chicken', 'nuts'] },
    { name: "清炒豆芽", recipe: "豆芽洗净清炒。", allergens: ['soy'] }, // Bean sprouts usually soy or mung
    { name: "蒸红薯叶", recipe: "红薯叶洗净，拌面粉蒸熟。", allergens: ['wheat'] },
    { name: "香煎带鱼(去刺)", recipe: "带鱼煎熟，去刺取肉。", allergens: ['seafood'] },
    { name: "莴笋炒肉", recipe: "莴笋去皮切片，加肉片炒。", allergens: ['pork'] },
    { name: "洋葱炒牛肉", recipe: "洋葱切丝炒软，加牛肉片。", allergens: ['beef'] },
    { name: "清蒸排骨", recipe: "排骨洗净，加淀粉抓匀清蒸。", allergens: ['pork'] },
    { name: "番茄炖牛腩", recipe: "牛腩炖烂，加入番茄块。", allergens: ['beef'] },
    { name: "素炒三丝", recipe: "土豆丝、胡萝卜丝、青椒丝同炒。", allergens: [] },
    { name: "清炒苋菜", recipe: "苋菜洗净清炒，汤汁红润。", allergens: [] },
    { name: "口蘑炒肉", recipe: "口蘑切片，加肉片炒。", allergens: ['pork'] },
    { name: "蒸酿苦瓜", recipe: "苦瓜切圈，塞入肉馅蒸熟。", allergens: ['pork'] },
    { name: "清炒茼蒿", recipe: "茼蒿洗净清炒。", allergens: [] },
    { name: "芋头蒸肉", recipe: "芋头切块，铺上粉蒸肉蒸熟。", allergens: ['pork', 'wheat'] }, // Rice powder usually, but sometimes wheat
    { name: "莲藕排骨", recipe: "莲藕切块和排骨同炖。", allergens: ['pork'] },
    { name: "腐竹炒木耳", recipe: "腐竹泡发，木耳泡发同炒。", allergens: ['soy'] },
    { name: "清蒸鳕鱼", recipe: "鳕鱼解冻清蒸(确认不过敏)。", allergens: ['seafood'] },
    { name: "肉末豆角", recipe: "豆角切碎煮熟，加肉末炒。", allergens: ['pork'] },
    { name: "金针菇肥牛", recipe: "金针菇煮熟，肥牛焯水，淋少许汁。", allergens: ['beef'] },
    { name: "清炒芥蓝", recipe: "芥蓝焯水清炒。", allergens: [] },
    { name: "百合炒西芹", recipe: "百合泡发，西芹切段同炒。", allergens: [] },
    { name: "红烧冬瓜", recipe: "冬瓜切块，红烧至软烂。", allergens: [] }, // Soy sauce might be used but basic is veggie
    { name: "蒜苔炒肉", recipe: "蒜苔切丁，加肉末炒。", allergens: ['pork'] },
    { name: "清蒸肉饼", recipe: "猪肉剁碎，加马蹄碎蒸熟。", allergens: ['pork'] },
    { name: "香煎豆腐", recipe: "老豆腐切片煎至两面金黄。", allergens: ['soy'] },
    { name: "炒合菜", recipe: "韭菜、豆芽、粉条同炒。", allergens: ['soy'] },
    { name: "松仁玉米", recipe: "玉米粒加松仁炒(确认不过敏坚果)。", allergens: ['corn', 'nuts'] },
    { name: "糖醋里脊(番茄版)", recipe: "里脊肉炸熟，裹番茄酱。", allergens: ['pork', 'wheat'] }, // Batter usually has flour
    { name: "滑蛋牛肉(无蛋版)", recipe: "可用嫩豆腐代替蛋，做成羹。", allergens: ['beef', 'soy'] },
    { name: "肉末茄子", recipe: "茄子切条炒软，加肉末。", allergens: ['pork'] },
    { name: "清炒紫甘蓝", recipe: "紫甘蓝切丝清炒。", allergens: [] },
    { name: "白菜炖粉条", recipe: "大白菜切块，加粉条炖软。", allergens: [] },
    { name: "西红柿炒西葫芦", recipe: "两者切片同炒。", allergens: [] },
    { name: "肉末蒸蛋(无蛋版)", recipe: "可用南瓜泥代替蛋液蒸肉末。", allergens: ['pork'] }
];

const soups = [
    { name: "排骨冬瓜汤", recipe: "排骨炖汤，后下冬瓜。", allergens: ['pork'] },
    { name: "玉米排骨汤", recipe: "排骨和玉米段同炖。", allergens: ['pork', 'corn'] },
    { name: "西红柿牛肉汤", recipe: "牛肉切片煮汤，加西红柿。", allergens: ['beef'] },
    { name: "紫菜肉丸汤", recipe: "水开下肉丸，最后放紫菜。", allergens: ['pork', 'seafood'] }, // Seaweed is seafood-ish
    { name: "青菜豆腐汤", recipe: "水开下豆腐，最后放青菜。", allergens: ['soy'] },
    { name: "白萝卜羊肉汤", recipe: "羊肉去腥炖汤，加白萝卜。", allergens: ['mutton'] },
    { name: "山药排骨汤", recipe: "排骨炖烂，加山药块。", allergens: ['pork'] },
    { name: "菌菇汤", recipe: "多种菌菇焯水后煮汤。", allergens: [] },
    { name: "菠菜猪肝汤", recipe: "猪肝切片煮熟，下菠菜。", allergens: ['pork'] },
    { name: "丝瓜肉片汤", recipe: "肉片煮熟，下丝瓜。", allergens: ['pork'] },
    { name: "黄瓜蛋花汤(无蛋版)", recipe: "黄瓜切片煮汤，可加肉片。", allergens: ['pork'] },
    { name: "南瓜浓汤", recipe: "南瓜蒸熟打泥加水煮开。", allergens: [] },
    { name: "莲藕排骨汤", recipe: "莲藕切块和排骨慢炖。", allergens: ['pork'] },
    { name: "海带排骨汤", recipe: "海带泡发和排骨同炖。", allergens: ['pork', 'seafood'] },
    { name: "鲫鱼豆腐汤", recipe: "鲫鱼煎黄加水炖白，滤渣喝汤。", allergens: ['seafood', 'soy'] },
    { name: "平菇肉片汤", recipe: "平菇撕条和肉片煮汤。", allergens: ['pork'] },
    { name: "冬瓜丸子汤", recipe: "冬瓜切片，加猪肉丸。", allergens: ['pork'] },
    { name: "番茄土豆汤", recipe: "番茄炒出汁，加土豆块煮汤。", allergens: [] },
    { name: "白菜豆腐汤", recipe: "大白菜和豆腐煮汤。", allergens: ['soy'] },
    { name: "红枣鸡汤", recipe: "整鸡炖汤，加几颗红枣。", allergens: ['chicken'] },
    { name: "虫草花瘦肉汤", recipe: "虫草花和瘦肉同炖。", allergens: ['pork'] },
    { name: "苹果瘦肉汤", recipe: "苹果去皮切块，和瘦肉煮汤，开胃。", allergens: ['pork'] },
    { name: "雪梨银耳汤", recipe: "银耳泡发，雪梨切块煮甜汤。", allergens: [] },
    { name: "绿豆汤", recipe: "绿豆煮开花，消暑。", allergens: [] },
    { name: "红豆薏米汤", recipe: "红豆薏米同煮去湿。", allergens: [] }
];

const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const mealTypes = ['早餐', '午餐', '晚餐'];
const mealKeys = ['breakfast', 'lunch', 'dinner'];

// State
let weeklyPlan = {}; // Format: { "0": { "breakfast": {staple, dishes:[], soup}, ... }, ... }
let selectedAllergens = new Set(); // Stores strings of selected allergens

function init() {
    renderGridStructure();
    renderStats();
    
    // Add event listeners
    document.getElementById('back-btn').addEventListener('click', closeRecipe);
    document.getElementById('confirm-allergens').addEventListener('click', confirmAllergens);
}

function confirmAllergens() {
    const checkboxes = document.querySelectorAll('.allergen-checkbox:checked');
    selectedAllergens.clear();
    checkboxes.forEach(cb => selectedAllergens.add(cb.value));
    
    alert('过敏源设置已更新！现在的随机菜单将避开您选择的食材。');
    
    // Optional: Clear existing plan or just let user regenerate? 
    // User said "Then the random menu comes out matches". So next click matches.
}

function renderGridStructure() {
    const grid = document.querySelector('.week-grid');
    const mealLabels = ["早餐", "午餐", "晚餐"];

    // Create 7 columns (one for each day)
    for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
        // Create Day Column
        const dayCol = document.createElement('div');
        dayCol.className = 'day-column';
        
        // Add Day Header
        const header = document.createElement('div');
        header.className = 'day-header';
        header.innerText = weekDays[dayIndex];
        dayCol.appendChild(header);

        // Add 3 Meal Cards
        mealLabels.forEach((label, mealIndex) => {
            const cell = document.createElement('div');
            cell.className = 'meal-card';
            cell.id = `cell-${dayIndex}-${mealIndex}`;
            
            // Internal HTML
            cell.innerHTML = `
                <div class="meal-type-label">${label}</div>
                <button class="random-btn" onclick="generateMeal(${dayIndex}, ${mealIndex})">🎲 随机生成</button>
                <div class="meal-content" id="content-${dayIndex}-${mealIndex}">
                    <div style="text-align:center; color:#ccc; margin-top:20px;">点击按钮生成</div>
                </div>
                <div id="actions-${dayIndex}-${mealIndex}" class="hidden">
                    <button class="recipe-btn" onclick="showRecipe(${dayIndex}, ${mealIndex})">📖 查看做法</button>
                </div>
            `;
            
            dayCol.appendChild(cell);
        });

        grid.appendChild(dayCol);
    }
}

function getRandomItem(array) {
    // Filter array based on selectedAllergens
    const safeItems = array.filter(item => {
        // If item has no allergens defined, assume safe (or check logic)
        // Here we defined them.
        if (!item.allergens) return true;
        
        // Check if any of item's allergens are in selectedAllergens
        for (let allergen of item.allergens) {
            if (selectedAllergens.has(allergen)) {
                return false; // Exclude
            }
        }
        return true;
    });

    if (safeItems.length === 0) return null;
    return safeItems[Math.floor(Math.random() * safeItems.length)];
}

function generateMeal(dayIndex, mealIndex) {
    // 1. Select Staple
    const staple = getRandomItem(staples);
    if (!staple) {
        alert("抱歉，根据您的过敏源设置，没有合适的主食可选。请减少过敏源或联系管理员添加菜谱。");
        return;
    }
    
    // 2. Select Soup
    const soup = getRandomItem(soups);
    if (!soup) {
         alert("抱歉，根据您的过敏源设置，没有合适的汤可选。");
         return;
    }
    
    // 3. Select 2 Dishes (Distinct)
    // Constraint: Check what has been eaten today to avoid duplicates
    const dayMeals = getMealsForDay(dayIndex);
    const usedNames = new Set();
    
    // Collect used names in OTHER meals of the same day
    Object.keys(dayMeals).forEach(mKey => {
        if (parseInt(mKey) === mealIndex) return; // Skip current meal being generated
        const m = dayMeals[mKey];
        if (m) {
            if (m.staple) usedNames.add(m.staple.name);
            if (m.soup) usedNames.add(m.soup.name);
            if (m.dishes) m.dishes.forEach(d => usedNames.add(d.name));
        }
    });

    let d1, d2;
    let attempts = 0;
    
    // Try to find d1
    do {
        d1 = getRandomItem(dishes);
        attempts++;
    } while (d1 && usedNames.has(d1.name) && attempts < 50);
    
    if (!d1) {
        alert("抱歉，没有合适的菜品可选。");
        return;
    }
    usedNames.add(d1.name); // Add to local used for d2 check

    // Try to find d2
    attempts = 0;
    do {
        d2 = getRandomItem(dishes);
        attempts++;
    } while (d2 && (usedNames.has(d2.name) || d2.name === d1.name) && attempts < 50);

    if (!d2) {
         // Fallback if only 1 dish available? Just use d1? Or alert.
         // Let's just alert to be safe.
         alert("抱歉，没有足够的不重复菜品可选。");
         return;
    }

    // Save to State
    if (!weeklyPlan[dayIndex]) weeklyPlan[dayIndex] = {};
    weeklyPlan[dayIndex][mealIndex] = {
        staple: staple,
        soup: soup,
        dishes: [d1, d2]
    };

    // Render UI
    renderCell(dayIndex, mealIndex);
    
    // Update Stats
    renderStats();
}

function getMealsForDay(dayIndex) {
    return weeklyPlan[dayIndex] || {};
}

function renderCell(dayIndex, mealIndex) {
    const data = weeklyPlan[dayIndex][mealIndex];
    const contentDiv = document.getElementById(`content-${dayIndex}-${mealIndex}`);
    const actionDiv = document.getElementById(`actions-${dayIndex}-${mealIndex}`);
    
    let html = `
        <div class="meal-item"><span class="meal-item-icon">🍚</span> <b>${data.staple.name}</b></div>
        <div class="meal-item"><span class="meal-item-icon">🥗</span> ${data.dishes[0].name}</div>
        <div class="meal-item"><span class="meal-item-icon">🥗</span> ${data.dishes[1].name}</div>
        <div class="meal-item"><span class="meal-item-icon">🍲</span> ${data.soup.name}</div>
    `;
    
    contentDiv.innerHTML = html;
    actionDiv.classList.remove('hidden');
}

function showRecipe(dayIndex, mealIndex) {
    const data = weeklyPlan[dayIndex][mealIndex];
    if (!data) return;

    const modal = document.getElementById('recipe-view');
    const container = document.getElementById('recipe-details');
    const title = document.getElementById('recipe-title');
    
    title.innerText = `${weekDays[dayIndex]} ${mealTypes[mealIndex]} - 做法详情`;
    
    let html = '';
    
    // Helper to add card
    const addCard = (type, item) => {
        return `
            <div class="recipe-card">
                <h3>${type}: ${item.name}</h3>
                <p>${item.recipe}</p>
            </div>
        `;
    };

    html += addCard('主食', data.staple);
    html += addCard('菜品 1', data.dishes[0]);
    html += addCard('菜品 2', data.dishes[1]);
    html += addCard('汤', data.soup);

    container.innerHTML = html;
    modal.classList.remove('hidden');
    document.getElementById('main-view').style.display = 'none'; // Optional: hide main to avoid scroll issues or just overlay
}

function closeRecipe() {
    document.getElementById('recipe-view').classList.add('hidden');
    document.getElementById('main-view').style.display = 'block';
}

function renderStats() {
    const stats = {};
    
    // Traverse weeklyPlan
    Object.values(weeklyPlan).forEach(dayMeals => {
        Object.values(dayMeals).forEach(meal => {
            if (!meal) return;
            
            // Count Staple
            stats[meal.staple.name] = (stats[meal.staple.name] || 0) + 1;
            // Count Soup
            stats[meal.soup.name] = (stats[meal.soup.name] || 0) + 1;
            // Count Dishes
            meal.dishes.forEach(d => {
                stats[d.name] = (stats[d.name] || 0) + 1;
            });
        });
    });

    // Sort by frequency
    const sortedStats = Object.entries(stats).sort((a, b) => b[1] - a[1]);
    
    const container = document.getElementById('stats-container');
    container.innerHTML = sortedStats.map(([name, count]) => `
        <div class="stat-tag">
            ${name} <span class="stat-count">${count}</span>
        </div>
    `).join('');
}

// Initialize
init();
