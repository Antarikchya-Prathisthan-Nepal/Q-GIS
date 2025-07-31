import { defineConfig } from 'vitepress'
import mathjax3 from 'markdown-it-mathjax3'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "HEC-RAS",
  base: '/hec_ras/',
  lang: 'en-US',
  description: "HEC-RAS",


  markdown: {
    config: (md) => {
      md.use(mathjax3)
    }
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: './images/apn.png' }]
  ],

  themeConfig: {
    logo: { src: './images/ebook thumb.jpg'},
    // https://vitepress.dev/reference/default-theme-config

    search: {
      provider: 'algolia',
      options: {
        appId: '8J64VVRP8K',
        apiKey: '52f578a92b88ad6abde815aae2b0ad7c',
        indexName: 'vitepress'
      }
    },

    sidebar: [
      // Top-level separate Course Content link (not collapsible)
      {
        text: '☰ Course Content', link: '/content/course_content',
        // No items here — just a single clickable link
      },
      {
        text: 'Basic',
        collapsed: false,
        items: [
          { text: 'Introduction to R, RStudio', link: '/content/1_introduction' },
          { text: 'Data Visualization', link: '/content/2_data_visualization' },
          { text: 'Scatterplots & Regression', link: '/content/3_scatterplots_&_regression' },
          { text: 'Simple Linear Regression', link: '/content/4_unsteady_flow' },
          { text: 'Multiple Linear Regression', link: '/content/5_multiple_linear_regression' },
        ]
      }
    ],

    nav: [
      { text: 'Antarikchya', link: 'https://antarikchya.org.np/' },
      { text: 'Content', link: '/content/course_content' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Antarikchya-Prathisthan-Nepal'},
      { icon: 'linkedin', link: 'https://www.linkedin.com/company/antarikchya/'},
      { icon: 'facebook', link: 'https://www.facebook.com/antarikchya'},
      { icon: 'instagram', link: 'https://www.instagram.com/antarikchya/'},
      { icon: 'x', link: 'https://x.com/antarikchya'},
      { icon: 'whatsapp', link: 'https://chat.whatsapp.com/KlcGW72NlAm8b5Mb2mf9G8'}
    ], 

    editLink: {
      pattern: 'https://github.com/kushalkessi',
      text: 'Edit this page on GitHub'
    },

    lastUpdated: {
      text: 'Last updated on',
    },

    outline: [2, 3], // shows h2 and h3 in TOC

    footer: {
      message: 'Enhancing hydraulic analysis and flood modelling with HEC-RAS – The HEC-RAS eBook',
      copyright: `Copyright © ${new Date().getFullYear()} antarikchya`,
    },
  }
})