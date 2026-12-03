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

  function renderItems(items) {
    var listEl = document.getElementById('ingredient-list');
    var emptyEl = document.getElementById('empty-message');
    listEl.innerHTML = '';

    if (items.length === 0) {
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    items.forEach(function (item) {
      var li = document.createElement('li');
      li.className = 'ingredient-card';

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
      qtyEl.textContent = item.remainingQty + ' ' + item.unit;

      li.appendChild(info);
      li.appendChild(qtyEl);
      listEl.appendChild(li);
    });
  }

  var items = loadItems();
  renderItems(items);
})();
