(function () {
  var STORAGE_KEY = 'grocygo';

  var SAMPLE_ITEMS = [
    {
      id: 'sample-cardamom',
      name: 'cardamom',
      restockedQty: 20,
      remainingQty: 20,
      unit: 'grams',
      shelf: '5th shelf'
    },
    {
      id: 'sample-ghee',
      name: 'ghee',
      restockedQty: 500,
      remainingQty: 500,
      unit: 'ml',
      shelf: '1st shelf'
    },
    {
      id: 'sample-tea-powder',
      name: 'tea powder',
      restockedQty: 250,
      remainingQty: 250,
      unit: 'grams',
      shelf: '3rd shelf'
    }
  ];

  var params = new URLSearchParams(location.search);
  var isReset = params.get('reset') === '1';

  if (isReset) {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }

  function loadItems() {
    if (isReset) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      return [];
    }
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_ITEMS));
      return SAMPLE_ITEMS.slice();
    }
    try {
      var parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function formatNumber(num) {
    return Math.round(num * 100) / 100;
  }

  var items = loadItems();
  var searchQuery = '';

  function renderItems() {
    var listEl = document.getElementById('ingredient-list');
    var emptyEl = document.getElementById('empty-message');
    listEl.innerHTML = '';

    var query = searchQuery.trim().toLowerCase();
    var visibleItems = query
      ? items.filter(function (item) {
          return item.name.toLowerCase().indexOf(query) !== -1;
        })
      : items;

    if (items.length === 0) {
      emptyEl.textContent = 'No ingredients yet.';
      emptyEl.hidden = false;
      return;
    }

    if (visibleItems.length === 0) {
      emptyEl.textContent = 'No matching ingredient found.';
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    visibleItems.forEach(function (item) {
      var li = document.createElement('li');
      li.className = 'ingredient-card';

      var top = document.createElement('div');
      top.className = 'card-top';

      var info = document.createElement('div');
      var nameEl = document.createElement('div');
      nameEl.className = 'ingredient-name';
      nameEl.textContent = item.name;

      var shelfEl = document.createElement('div');
      shelfEl.className = 'ingredient-shelf';
      shelfEl.textContent = item.shelf;

      info.appendChild(nameEl);
      info.appendChild(shelfEl);

      var qtyEl = document.createElement('span');
      qtyEl.className = 'ingredient-qty';
      qtyEl.textContent = item.remainingQty + ' ' + item.unit + ' left';

      top.appendChild(info);
      top.appendChild(qtyEl);

      var useForm = document.createElement('form');
      useForm.className = 'use-form';
      useForm.noValidate = true;

      var usedField = document.createElement('div');
      usedField.className = 'field';

      var usedLabel = document.createElement('label');
      var inputId = 'used-' + item.id;
      usedLabel.setAttribute('for', inputId);
      usedLabel.textContent = 'Quantity used (' + item.unit + ')';

      var usedInput = document.createElement('input');
      usedInput.id = inputId;
      usedInput.type = 'text';
      usedInput.setAttribute('inputmode', 'decimal');
      usedInput.placeholder = 'e.g. 16';

      usedField.appendChild(usedLabel);
      usedField.appendChild(usedInput);

      var updateBtn = document.createElement('button');
      updateBtn.type = 'submit';
      updateBtn.className = 'btn-secondary';
      updateBtn.textContent = 'Update';

      useForm.appendChild(usedField);
      useForm.appendChild(updateBtn);

      useForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var usedValue = Number(usedInput.value.trim());
        if (isNaN(usedValue) || usedInput.value.trim() === '' || usedValue < 0) {
          return;
        }
        item.remainingQty = formatNumber(Math.max(0, item.remainingQty - usedValue));
        saveItems(items);
        var searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', function () {
    searchQuery = searchInput.value;
    renderItems();
  });

  var clearSearchBtn = document.getElementById('clear-search');
  clearSearchBtn.addEventListener('click', function () {
    searchInput.value = '';
    searchQuery = '';
    renderItems();
  });

  renderItems();
      });

      li.appendChild(top);
      li.appendChild(useForm);
      listEl.appendChild(li);
    });
  }

  var addForm = document.getElementById('add-form');
  addForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var nameInput = document.getElementById('ing-name');
    var qtyInput = document.getElementById('ing-qty');
    var unitInput = document.getElementById('ing-unit');
    var shelfInput = document.getElementById('ing-shelf');

    var name = nameInput.value.trim();
    var qty = Number(qtyInput.value.trim());
    var unit = unitInput.value.trim() || 'grams';
    var shelf = shelfInput.value.trim() || 'Kitchen';

    if (!name || isNaN(qty) || qtyInput.value.trim() === '' || qty < 0) {
      return;
    }

    items.push({
      id: 'item-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      name: name,
      restockedQty: formatNumber(qty),
      remainingQty: formatNumber(qty),
      unit: unit,
      shelf: shelf
    });

    saveItems(items);
    nameInput.value = '';
    qtyInput.value = '';
    shelfInput.value = '';
    var searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', function () {
    searchQuery = searchInput.value;
    renderItems();
  });

  var clearSearchBtn = document.getElementById('clear-search');
  clearSearchBtn.addEventListener('click', function () {
    searchInput.value = '';
    searchQuery = '';
    renderItems();
  });

  renderItems();
  });

  var searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', function () {
    searchQuery = searchInput.value;
    renderItems();
  });

  var clearSearchBtn = document.getElementById('clear-search');
  clearSearchBtn.addEventListener('click', function () {
    searchInput.value = '';
    searchQuery = '';
    renderItems();
  });

  renderItems();
})();
