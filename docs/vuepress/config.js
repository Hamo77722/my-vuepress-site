const { defaultTheme } = require('@vuepress/theme-default')

module.exports = {
  title: 'My Modern Site 😎',
  description: 'A colorful and stylish VuePress website',
  theme: defaultTheme({
    navbar: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about.html' },
      { text: 'Contact', link: '/contact.html' }
    ],
    sidebar: {
      '/': [
        '',
        'about',
        'contact'
      ]
    }
  })
}

