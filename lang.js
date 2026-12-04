// Language: Tamil first, then English, then Tanglish. ?lang=en|ta|tl in the link wins, then the last choice.
(function () {
  var ok = /^(ta|en|tl)$/
  var q = new URLSearchParams(location.search).get('lang')
  var saved = null
  try { saved = localStorage.getItem('dt_lang') } catch (e) {}
  var l = ok.test(q) ? q : ok.test(saved) ? saved : 'ta'
  var html = document.documentElement

  function apply(lang) {
    l = lang
    html.setAttribute('data-lang', lang)
    html.lang = lang === 'ta' ? 'ta' : 'en'
    var t = document.querySelector('title')
    if (t && t.dataset[lang]) document.title = t.dataset[lang]
    var bs = document.querySelectorAll('.lang button')
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].dataset.l === lang ? 'true' : 'false')
  }
  apply(l)

  document.addEventListener('DOMContentLoaded', function () {
    apply(l)
    var bs = document.querySelectorAll('.lang button')
    for (var i = 0; i < bs.length; i++) bs[i].addEventListener('click', function () {
      var n = this.dataset.l
      try { localStorage.setItem('dt_lang', n) } catch (e) {}
      if (new URLSearchParams(location.search).has('lang')) {
        var u = new URL(location.href); u.searchParams.set('lang', n); history.replaceState(null, '', u)
      }
      apply(n)
    })
  })
})()
