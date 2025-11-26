window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    const content = document.getElementById('content');

    const delay = 500;

    setTimeout(function() {

        loader.style.display = 'none';

        content.style.display = 'block';

    }, delay);

});