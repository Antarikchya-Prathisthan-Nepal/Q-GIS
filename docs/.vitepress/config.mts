import { defineConfig } from 'vitepress'
import mathjax3 from 'markdown-it-mathjax3'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Q GIS",
  base: '/qgis/',
  lang: 'en-US',
  description: "Q GIS",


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
          { text: 'Introduction to Q GIS', link: '/content/1_introduction' },
          { text: 'Data Management and Visualization', link: '/content/2_data_visualization' },
          { text: 'Editing and Geoprocessing', link: '/content/3_editing_&_geoprocessing' },
          { text: 'Advanced Data Analysis', link: '/content/4_advance_analysis' },
          { text: 'Publishing App and Print Layout', link: '/content/5_publish_app_&_print_layout' },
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
      message: '',
      copyright: `Copyright © ${new Date().getFullYear()} antarikchya`,
    },
  }
})