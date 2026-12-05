  const filterButtons = document.querySelectorAll('#docFilters [data-filter]');
  const docItems = [...document.querySelectorAll('.doc-item')];
  const docSearch = document.getElementById('docSearch');
  let activeFilter = 'all';
  function filterDocuments(){ 
    const term = docSearch.value.trim().toLowerCase();
    let visible = 0;
    docItems.forEach(item => {
      const categoryMatch = activeFilter === 'all' || item.dataset.category === activeFilter;
      const searchMatch = !term || (item.dataset.search + ' ' + item.innerText).toLowerCase().includes(term);
      const show = categoryMatch && searchMatch;
      item.classList.toggle('d-none', !show);
      if(show) visible++;
    });
    document.getElementById('emptyDocs').style.display = visible ? 'none' : 'block';
  }
  filterButtons.forEach(btn => btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); activeFilter = btn.dataset.filter; filterDocuments();
  }));
  docSearch.addEventListener('input', filterDocuments);


  const detailModal = new bootstrap.Modal(document.getElementById('detailModal'));
  function showDetail(raw){
    const parts = raw.split('|');
    document.getElementById('detailTitle').textContent = parts[0] || 'Archive details';
    document.getElementById('detailBody').textContent = parts.slice(1).join('|') || 'More information will be added to this archive record.';
    detailModal.show();
  }
  document.querySelectorAll('[data-detail]').forEach(el => el.addEventListener('click', () => showDetail(el.dataset.detail)));


  const form = document.getElementById('contactForm');
  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopPropagation();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      document.getElementById('formMessage').textContent = 'Please review the required fields above.';
      document.getElementById('formMessage').className = 'small mt-3 text-danger';
      return;
    }
    const file = document.getElementById('file').files[0];
    if (file && file.size > 10 * 1024 * 1024) {
      document.getElementById('formMessage').textContent = 'The selected file is larger than 10 MB. Please choose a smaller file.';
      document.getElementById('formMessage').className = 'small mt-3 text-danger';
      return;
    }
    document.getElementById('formMessage').textContent = 'Your form is valid. This demo is not connected to a server, so no submission has been sent. Connect a secure backend to receive inquiries and files.';
    document.getElementById('formMessage').className = 'small mt-3 text-success';
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  document.querySelectorAll('#mainNav .nav-link, #mainNav .btn').forEach(link => link.addEventListener('click', () => {
    const nav = document.getElementById('mainNav');
    if (nav.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(nav).hide();
  }));
