// Array of menu items
let menuItems = [];

// Available icons
const hqIcons = {
    create: 'icons/edit.png',
    workvivo: 'icons/workvivo.png',
    servicenow: 'icons/servicenow.png',
    confluence: 'icons/confluence.png',
    sharepoint: 'icons/sharepoint.png',
    cvo: 'icons/cvo.jpg',
    ms365: 'icons/ms365.png',
    jira: 'icons/jira.png',
    box: 'icons/box.jpg',
    x: 'icons/twitter.jpg',
    zoom: 'icons/zoom.png',
    onedrive: 'icons/onedrive.png',
    outlook: 'icons/outlook.jpg',
    google: 'icons/google.jpg',
    gdrive: 'icons/gdrive.png',
    gmail: 'icons/gmail.png',
    gcalendar: 'icons/gcalendar.png',
    workday: 'icons/workday.png'
};

// Populate default menu items for multiple languages
const templates = {
    scratch: [],
    englishUs: [
        { title: "Start New Chat", prompt: "", icon: "create" },
        { title: "Summarize Content", prompt: "Summarize latest updates for the last 5 days.", icon: "workvivo" },
        { title: "Latest News", prompt: "Summarize latest news for the last 30 days.", icon: "workvivo" },
        { title: "Expense Report", prompt: "@workday Review My Latest Expense Report", icon: "workday" },
        { title: "Open Tickets", prompt: "@servicenow list and summarize all of my opened tickets", icon: "servicenow" },
        { title: "Latest Files", prompt: "@googledrive view latest updated files", icon: "gdrive" },
        { title: "Timeoff Balance", prompt: "@workday View My Timeoff Balance", icon: "workday" },
        { title: "Hardware Request", prompt: "@servicenow Review My Hardware Request", icon: "servicenow" }
    ],
    englishUk: [
        { title: "Start New Chat", prompt: "", icon: "create" },
        { title: "Summarise Content", prompt: "Summarise latest updates for the last 5 days.", icon: "workvivo" },
        { title: "Latest News", prompt: "Summarise latest news for the last 30 days.", icon: "workvivo" },
        { title: "Expense Report", prompt: "@workday Review My Latest Expense Report", icon: "workday" },
        { title: "Open Tickets", prompt: "@servicenow list and summarise all of my opened tickets", icon: "servicenow" },
        { title: "Latest Files", prompt: "@googledrive view latest updated files", icon: "gdrive" },
        { title: "Timeoff Balance", prompt: "@workday View My Timeoff Balance", icon: "workday" },
        { title: "Hardware Request", prompt: "@servicenow Review My Hardware Request", icon: "servicenow" }
    ],
    portuguese: [
        { title: "Nova Conversa", prompt: "", icon: "create" },
        { title: "Resumir Conteúdo", prompt: "Resuma as atualizações dos últimos 5 dias.", icon: "workvivo" },
        { title: "Últimas Notícias", prompt: "Resuma as notícias dos últimos 30 dias.", icon: "workvivo" },
        { title: "Chamados Abertos", prompt: "@servicenow Liste e resuma todos os meus tickets abertos (open tickets)", icon: "servicenow" },
        { title: "Relatório de Despesas", prompt: "@workday Analise meu relatório de despesas mais recente (latest expense report).", icon: "workday" },
        { title: "Arquivos Recentes", prompt: "@googledrive Liste os 10 arquivos mais recentes.", icon: "gdrive" },
        { title: "Saldo de Férias", prompt: "@workday Qual é o meu saldo de férias?", icon: "workday" },
        { title: "Política de Férias", prompt: "Resuma a política de férias da empresa.", icon: "workvivo" }
    ],
    spanish: [
        { title: "Nueva Conversación", prompt: "", icon: "create" },
        { title: "Resumir Contenido", prompt: "Resume las actualizaciones de los últimos 5 días.", icon: "workvivo" },
        { title: "Últimas Noticias", prompt: "Resume las noticias de los últimos 30 dias.", icon: "workvivo" },
        { title: "Tickets Abiertos", prompt: "@servicenow Enumera y resume todos mis tickets abiertos (open tickets)", icon: "servicenow" },
        { title: "Informe de Gastos", prompt: "@workday Analiza mi informe de gastos más reciente (latest expense report).", icon: "workday" },
        { title: "Archivos Recientes", prompt: "@googledrive Enumera los 10 archivos más recientes.", icon: "gdrive" },
        { title: "Saldo de Vacaciones", prompt: "@workday ¿Cuál es mi saldo de vacaciones?", icon: "workday" },
        { title: "Política de Vacaciones", prompt: "Resume la política de vacaciones de la empresa.", icon: "workvivo" }
    ],
    french: [
        { title: "Nouvelle Discussion", prompt: "", icon: "create" },
        { title: "Résumer le Contenu", prompt: "Résume les dernières mises à jour des 5 derniers jours.", icon: "workvivo" },
        { title: "Dernières Nouvelles", prompt: "Résume les dernières nouvelles des 30 derniers jours.", icon: "workvivo" },
        { title: "Rapport de Dépenses", prompt: "@workday Examine mon rapport de dépenses le plus récent (latest expense report)", icon: "workday" },
        { title: "Tickets Ouverts", prompt: "@servicenow liste et résume tous mes tickets ouverts (open tickets)", icon: "servicenow" },
        { title: "Fichiers Récents", prompt: "@googledrive affiche les fichiers mis à jour récemment", icon: "gdrive" },
        { title: "Solde de Congés", prompt: "@workday Affiche mon solde de congés (timeoff balance)", icon: "workday" },
        { title: "Demande de Matériel", prompt: "@servicenow Examine ma demande de matériel informatique (hardware request)", icon: "servicenow" }
    ]
};

// DOM elements
const templateSelect = document.getElementById('template-select');
const titleInput = document.getElementById('item-title');
const promptInput = document.getElementById('item-prompt');
const iconSelect = document.getElementById('item-icon');
const addBtn = document.getElementById('add-btn');
const itemList = document.getElementById('item-list');
const previewContainer = document.getElementById('preview-container');
const jsonOutput = document.getElementById('json-output');
const copyBtn = document.getElementById('copy-btn');
const editBtn = document.getElementById('edit-btn');

let draggedItemIndex = null;

// Event listeners
templateSelect.addEventListener('change', handleTemplateChange);
addBtn.addEventListener('click', addItem);
copyBtn.addEventListener('click', copyToClipboard);
editBtn.addEventListener('click', toggleEditMode);

function handleTemplateChange() {
    const selected = templateSelect.value;
    menuItems = JSON.parse(JSON.stringify(templates[selected]));
    updateUI();
}

function addItem() {
    const title = titleInput.value.trim();
    const prompt = promptInput.value.trim();
    const icon = iconSelect.value;

    if (!title) {
        alert('Please fill in the Button Title.');
        return;
    }

    menuItems.push({ title, prompt, icon });
    
    titleInput.value = '';
    promptInput.value = '';
    titleInput.focus();

    updateUI();
}

function deleteItem(index) {
    menuItems.splice(index, 1);
    updateUI();
}

function updateUI() {
    renderList();
    renderPreview();
    updateJSON();
}

function renderList() {
    itemList.innerHTML = '';
    
    menuItems.forEach((item, index) => {
        const li = document.createElement('div');
        li.className = 'list-item';
        li.draggable = true;
        
        li.innerHTML = `
            <div>
                <span class="drag-handle">☰</span>
                <strong>${item.title}</strong>
            </div>
            <button class="delete-btn" onclick="deleteItem(${index})">Delete</button>
        `;

        li.addEventListener('dragstart', (e) => {
            draggedItemIndex = index;
            e.dataTransfer.effectAllowed = 'move';
            setTimeout(() => li.style.opacity = '0.5', 0);
        });

        li.addEventListener('dragend', () => {
            li.style.opacity = '1';
            draggedItemIndex = null;
        });

        li.addEventListener('dragover', (e) => {
            e.preventDefault();
            if (draggedItemIndex !== index) {
                li.classList.add('drag-over');
            }
        });

        li.addEventListener('dragleave', () => {
            li.classList.remove('drag-over');
        });

        li.addEventListener('drop', (e) => {
            e.preventDefault();
            li.classList.remove('drag-over');
            
            if (draggedItemIndex !== null && draggedItemIndex !== index) {
                const draggedItem = menuItems.splice(draggedItemIndex, 1)[0];
                menuItems.splice(index, 0, draggedItem);
                updateUI();
            }
        });

        itemList.appendChild(li);
    });
}

function renderPreview() {
    previewContainer.innerHTML = '';
    
    if (menuItems.length <= 4) {
        menuItems.forEach(item => {
            previewContainer.appendChild(createPillElement(item));
        });
    } else {
        for (let i = 0; i < 4; i++) {
            previewContainer.appendChild(createPillElement(menuItems[i]));
        }
        
        const moreContainer = document.createElement('div');
        moreContainer.className = 'more-container';

        // Set the correct label for the 'More' button according to the selected language
        let moreBtnLabel;
        switch (templateSelect.value) {
            case 'portuguese':
                moreBtnLabel = 'Mais';
                break;
            case 'spanish':
                moreBtnLabel = 'Más';
                break;
            case 'french':
                moreBtnLabel = 'Plus';
                break;
            default:
                moreBtnLabel = 'More';
        }
        
        const moreBtn = document.createElement('div');
        moreBtn.className = 'pill-btn more-btn';
        moreBtn.innerHTML = `
            <span>${moreBtnLabel}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:14px; height:14px;"><polyline points="6 9 12 15 18 9"></polyline></svg>
        `;
        moreContainer.appendChild(moreBtn);
        
        const moreMenu = document.createElement('div');
        moreMenu.className = 'more-menu';
        
        for (let i = 4; i < menuItems.length; i++) {
            moreMenu.appendChild(createPillElement(menuItems[i]));
        }
        
        moreContainer.appendChild(moreMenu);
        previewContainer.appendChild(moreContainer);
    }
}

function createPillElement(item) {
    const btn = document.createElement('div');
    btn.className = 'pill-btn';
    const iconPath = hqIcons[item.icon] || hqIcons['create'];
    btn.innerHTML = `<img src="${iconPath}" class="icon-img" alt="${item.icon}"><span>${item.title}</span>`;
    return btn;
}

function updateJSON() {
    const jsonString = JSON.stringify(menuItems, null, 4);
    const codeElement = document.getElementById('json-output');
    
    // Update the output with syntax highlighting if Prism is available
    if (window.Prism && Prism.languages.json) {
        // Use Prism to highlight the JSON
        codeElement.innerHTML = Prism.highlight(jsonString, Prism.languages.json, 'json');
    } else {
        // Fallback to plain text if Prism is not available
        codeElement.textContent = jsonString;
    }
}

function copyToClipboard() {
    if (menuItems.length === 0) return;
    
    const textToCopy = JSON.stringify(menuItems, null, 4);
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = 'Copied!';
        setTimeout(() => {
            copyBtn.innerText = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
}

function toggleEditMode() {
    const codeElement = document.getElementById('json-output');
    codeElement.contentEditable = codeElement.contentEditable === "true" ? "false" : "true";

    if (codeElement.contentEditable === "true") {
        editBtn.innerText = 'Edit Mode turned ON. Click here to SAVE changes';    
    } else {
        editBtn.innerText = 'Edit Output';
        try {
            const parsedData = JSON.parse(codeElement.textContent);
            if (Array.isArray(parsedData)) {
                menuItems = parsedData;
                updateUI();
            } else {
                alert('Invalid JSON format. Please ensure it is an array of objects.');
            }
        } catch (e) {
            alert('Invalid JSON format. Please correct the errors.');
        }
    }
    
}

// Load page with the 'Create from scratch' template selected by default
handleTemplateChange();