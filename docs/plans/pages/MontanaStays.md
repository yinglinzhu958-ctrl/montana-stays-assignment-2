---
kind: page
site: MontanaStays
revision: 1
status: approved
facts_complete: true
open_questions: 0
source_ref: docs/plans/pages/MontanaWebsiteAssembly.md; my-docs/specs/plan.md; approved implementation revision 1
---

# Montana Stays route manifest

The three routes implement MontanaWebsiteAssembly revision 1 and the signed MontanaDesktopSections components. The final desktop frames supply the layout and copy.

```page-spec
{
  "title": "Montana Stays",
  "locale": "en",
  "catalog": {
    "Accordion": {
      "codeHash": "56a29ba10c50c8d87651684f510bea73b05e6b010a7c4d471bfa9f7893ff4006",
      "cssHash": "a1225c28044262686882ee7af73a94e03c727e4709cc0feabf5a1f897b913a06",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "9f49fbc7b688b8740086bc9ba510f3f58441107500f6cf98ccbd50ef214c27ce"
    },
    "Button": {
      "codeHash": "40dc598d9f5c80c96f50036443daf9414dc75fe3dd522f5de49e41508e9193d3",
      "cssHash": "2482c0e8641ae1e26ff7a097d1c1f0153b90ed8dc599064854dcc932966d26e2",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "9f49fbc7b688b8740086bc9ba510f3f58441107500f6cf98ccbd50ef214c27ce"
    },
    "Card": {
      "codeHash": "7f177f432915be4961f02de09259649317b7e6916fbe54483a0ecd877be568dd",
      "cssHash": "243f18b1e02d7dee15e62ffb2aae42eda95fde8fdfb8bb0a902f8a7343c62735",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "9f49fbc7b688b8740086bc9ba510f3f58441107500f6cf98ccbd50ef214c27ce"
    },
    "Footer": {
      "codeHash": "f0f1050337e4ed5f521a5420584f997c6d81364d46f2fd5d5c096bed0052a5ad",
      "cssHash": "f42592efaa43195b00fa1eeb02897e877bda72cf80e291575388239c0702abb4",
      "dependencyHash": "0adca207f436b71cd0234b4226297886ce0d0f26745defe3d375dcc37a855621",
      "tokensHash": "9f49fbc7b688b8740086bc9ba510f3f58441107500f6cf98ccbd50ef214c27ce"
    },
    "Navigation": {
      "codeHash": "0f6def6d2ac3267fa04dd320b2fc96b18f932eac535b61ebf448ff23f5ef67fe",
      "cssHash": "ee751be69a21acd8dab8c59e892c88df5b4d6eaa1334fe9df89695bf906d34ff",
      "dependencyHash": "322f2b4f6aae44e49b4f2a1d7fb5720995f58a6b7e3e0295439541ec6e62df2f",
      "tokensHash": "9f49fbc7b688b8740086bc9ba510f3f58441107500f6cf98ccbd50ef214c27ce"
    },
    "StayGallery": {
      "codeHash": "b60a6ac83f4625e8017df15360e25fe1282e65737300bb0e3a7b1e080e1ebb5e",
      "cssHash": "033f4cf2d9d41badfac6e205c7a840d018051301a2425848faba75583fa692b7",
      "dependencyHash": "8a21849dda09145520be92588dc416e18ded3530f52e825ee02e5dec565c988d",
      "tokensHash": "9f49fbc7b688b8740086bc9ba510f3f58441107500f6cf98ccbd50ef214c27ce"
    },
    "Text": {
      "codeHash": "d6ec59f78f6b4536a9f360d563f3506bdf83b24dc3d7d47f1883ff4f95c6e485",
      "cssHash": "d1578d37cb54d1313d7ba7f6c93b9f58cdb31a250eeaa8133f7742e9f05ca965",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "9f49fbc7b688b8740086bc9ba510f3f58441107500f6cf98ccbd50ef214c27ce"
    },
    "StaySave": {
      "codeHash": "74bd5567857cc86111b2063ef42bbf25e3b9027f816683b9978fe3f42683edd3",
      "cssHash": "2fa3f83c8fd91f89397ae8cd45b34190430e62dbede7290494336d9e383d5377",
      "dependencyHash": "6659e5165eb5a8cf568840625d0cc3d484a4e5ac9e79857ca5e613c9f2547728",
      "tokensHash": "9f49fbc7b688b8740086bc9ba510f3f58441107500f6cf98ccbd50ef214c27ce"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "Airbnb (Copy) 2371:726, approved MontanaWebsiteAssembly revision 1.",
      "responsive": "1440 px desktop. Original geometry and snapshots in my-website/figma.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "navigation",
              "component": "Navigation",
              "props": {
                "variant": "main",
                "showCompactSearch": false,
                "homeHref": "/"
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-photo",
              "image": "montana-hero",
              "alt": "Montana landscape behind the home search"
            }
          ]
        },
        {
          "id": "welcome",
          "items": [
            {
              "id": "home-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "hero",
                "tone": "onPhoto"
              },
              "children": [
                "Start your trip to Montana"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "service-diamond",
          "items": [
            {
              "id": "tile-diamond",
              "component": "Card",
              "props": {
                "presentation": "serviceTile"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "serviceIcon": {
                  "name": "icon0",
                  "purpose": "Original Kit service icon."
                }
              }
            },
            {
              "id": "label-diamond",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel",
                "tone": "onPhoto"
              },
              "children": [
                "All"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "service-house",
          "items": [
            {
              "id": "tile-house",
              "component": "Card",
              "props": {
                "presentation": "serviceTile"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "serviceIcon": {
                  "name": "icon1",
                  "purpose": "Original Kit service icon."
                }
              }
            },
            {
              "id": "label-house",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel",
                "tone": "onPhoto"
              },
              "children": [
                "Homes"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "service-hotel",
          "items": [
            {
              "id": "tile-hotel",
              "component": "Card",
              "props": {
                "presentation": "serviceTile"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "serviceIcon": {
                  "name": "icon2",
                  "purpose": "Original Kit service icon."
                }
              }
            },
            {
              "id": "label-hotel",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel",
                "tone": "onPhoto"
              },
              "children": [
                "Hotels"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "service-clock",
          "items": [
            {
              "id": "tile-clock",
              "component": "Card",
              "props": {
                "presentation": "serviceTile"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "serviceIcon": {
                  "name": "icon3",
                  "purpose": "Original Kit service icon."
                }
              }
            },
            {
              "id": "label-clock",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel",
                "tone": "onPhoto"
              },
              "children": [
                "Experiences"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "service-tags",
          "items": [
            {
              "id": "tile-tags",
              "component": "Card",
              "props": {
                "presentation": "serviceTile"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "serviceIcon": {
                  "name": "icon4",
                  "purpose": "Original Kit service icon."
                }
              }
            },
            {
              "id": "label-tags",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel",
                "tone": "onPhoto"
              },
              "children": [
                "Services"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "search",
          "items": [
            {
              "id": "search-bar",
              "component": "Navigation",
              "props": {
                "variant": "expandedStays"
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {
              "id": "past-ninko",
              "component": "Card",
              "props": {
                "presentation": "pastStay"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "staySummary": {
                  "name": "ninko",
                  "purpose": "Display the previous stay and its reservation code."
                }
              }
            },
            {
              "id": "past-mission",
              "component": "Card",
              "props": {
                "presentation": "pastStay"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "staySummary": {
                  "name": "mission",
                  "purpose": "Display the previous stay and its reservation code."
                }
              }
            },
            {
              "id": "past-miller",
              "component": "Card",
              "props": {
                "presentation": "pastStay"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "staySummary": {
                  "name": "miller",
                  "purpose": "Display the previous stay and its reservation code."
                }
              }
            },
            {
              "id": "past-kenck",
              "component": "Card",
              "props": {
                "presentation": "pastStay"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "staySummary": {
                  "name": "kenck",
                  "purpose": "Display the previous stay and its reservation code."
                }
              }
            }
          ]
        },
        {
          "id": "gallery-title",
          "items": [
            {
              "id": "stays-heading",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "stayHeading"
              },
              "children": [
                "Stays in Montana"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "gallery",
          "items": [
            {
              "id": "stay-filters",
              "component": "StayGallery",
              "props": {
                "options": [
                  {
                    "label": "All stays",
                    "value": "all"
                  },
                  {
                    "label": "Cabins",
                    "value": "cabin"
                  },
                  {
                    "label": "Fire lookouts",
                    "value": "lookout"
                  },
                  {
                    "label": "Lodges",
                    "value": "lodge"
                  }
                ]
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "stays": {
                  "name": "listings",
                  "purpose": "Twelve photographed Montana stays with their categories."
                }
              }
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "site-footer",
              "component": "Footer",
              "props": {
                "title": "Inspiration for future getaways",
                "topics": [
                  "Popular",
                  "Arts & culture",
                  "Beach",
                  "Mountains",
                  "Outdoors",
                  "Things to do",
                  "Travel tips & inspiration",
                  "Airbnb-friendly apartments"
                ],
                "destinations": [
                  {
                    "name": "Whitefish",
                    "description": "Cabin rentals"
                  },
                  {
                    "name": "Missoula",
                    "description": "Apartment rentals"
                  },
                  {
                    "name": "Helena",
                    "description": "Historic stays"
                  },
                  {
                    "name": "West Glacier",
                    "description": "Lodge rentals"
                  },
                  {
                    "name": "Flathead Lake",
                    "description": "Lakeside stays"
                  },
                  {
                    "name": "Bigfork",
                    "description": "Cottage rentals"
                  },
                  {
                    "name": "Bozeman",
                    "description": "Guest suites"
                  },
                  {
                    "name": "Livingston",
                    "description": "Riverside stays"
                  },
                  {
                    "name": "Red Lodge",
                    "description": "Mountain stays"
                  },
                  {
                    "name": "Big Sky",
                    "description": "Chalet rentals"
                  },
                  {
                    "name": "Gardiner",
                    "description": "Gateway stays"
                  },
                  {
                    "name": "Townsend",
                    "description": "Forest cabins"
                  },
                  {
                    "name": "Kalispell",
                    "description": "Vacation rentals"
                  },
                  {
                    "name": "Seeley Lake",
                    "description": "Lakeside cabins"
                  },
                  {
                    "name": "Columbia Falls",
                    "description": "Family stays"
                  },
                  {
                    "name": "Ennis",
                    "description": "Fishing retreats"
                  },
                  {
                    "name": "Choteau",
                    "description": "Prairie stays"
                  }
                ],
                "groups": [
                  {
                    "title": "Support",
                    "labels": [
                      "Help Center",
                      "Get help with a safety issue",
                      "AirCover",
                      "Travel insurance",
                      "Anti-discrimination",
                      "Disability support",
                      "Cancellation options",
                      "Report a neighborhood concern"
                    ]
                  },
                  {
                    "title": "Hosting",
                    "labels": [
                      "Airbnb your home",
                      "Airbnb your experience",
                      "Airbnb your service",
                      "AirCover for Hosts",
                      "Hosting resources",
                      "Community forum",
                      "Hosting responsibly",
                      "Airbnb-friendly apartments",
                      "Join a free hosting class",
                      "Find a co-host",
                      "Refer a host"
                    ]
                  },
                  {
                    "title": "Airbnb",
                    "labels": [
                      "2026 Summer Release",
                      "Newsroom",
                      "Careers",
                      "Investors",
                      "Gift cards",
                      "Airbnb.org emergency stays"
                    ]
                  }
                ],
                "copyright": "© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap",
                "legal": [
                  "English (US)",
                  "$ USD",
                  "Facebook",
                  "X",
                  "Instagram"
                ]
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "max-width": "var(--spacing-navigation-header-width)",
          "margin-inline": "auto",
          "grid-template-columns": "minmax(0,1fr)"
        },
        "header": {
          "grid-row": "1",
          "grid-column": "1 / -1"
        },
        "hero": {
          "grid-row": "2",
          "grid-column": "1 / -1"
        },
        "hero-photo": {
          "width": "100%",
          "height": "calc(var(--spacing) * 106.5)",
          "display": "block"
        },
        "welcome": {
          "grid-row": "2",
          "grid-column": "1 / -1",
          "align-self": "start",
          "margin-inline": "calc(var(--spacing) * 20)",
          "margin-block": "calc(var(--spacing) * 20.5) 0"
        },
        "service-diamond": {
          "grid-row": "2",
          "grid-column": "1 / -1",
          "display": "grid",
          "align-self": "start",
          "justify-items": "center",
          "width": "calc(var(--spacing) * 20.5)",
          "margin-inline": "calc(var(--spacing) * 20) 0",
          "margin-block": "calc(var(--spacing) * 38.75) 0",
          "gap": "calc(var(--spacing) * 1.5)"
        },
        "service-house": {
          "grid-row": "2",
          "grid-column": "1 / -1",
          "display": "grid",
          "align-self": "start",
          "justify-items": "center",
          "width": "calc(var(--spacing) * 20.5)",
          "margin-inline": "calc(var(--spacing) * 56.5) 0",
          "margin-block": "calc(var(--spacing) * 38.75) 0",
          "gap": "calc(var(--spacing) * 1.5)"
        },
        "service-hotel": {
          "grid-row": "2",
          "grid-column": "1 / -1",
          "display": "grid",
          "align-self": "start",
          "justify-items": "center",
          "width": "calc(var(--spacing) * 20.5)",
          "margin-inline": "calc(var(--spacing) * 93) 0",
          "margin-block": "calc(var(--spacing) * 38.75) 0",
          "gap": "calc(var(--spacing) * 1.5)"
        },
        "service-clock": {
          "grid-row": "2",
          "grid-column": "1 / -1",
          "display": "grid",
          "align-self": "start",
          "justify-items": "center",
          "width": "calc(var(--spacing) * 20.5)",
          "margin-inline": "calc(var(--spacing) * 129.5) 0",
          "margin-block": "calc(var(--spacing) * 38.75) 0",
          "gap": "calc(var(--spacing) * 1.5)"
        },
        "service-tags": {
          "grid-row": "2",
          "grid-column": "1 / -1",
          "display": "grid",
          "align-self": "start",
          "justify-items": "center",
          "width": "calc(var(--spacing) * 20.5)",
          "margin-inline": "calc(var(--spacing) * 166) 0",
          "margin-block": "calc(var(--spacing) * 38.75) 0",
          "gap": "calc(var(--spacing) * 1.5)"
        },
        "search": {
          "grid-row": "2",
          "grid-column": "1 / -1",
          "align-self": "start",
          "margin-inline": "calc(var(--spacing) * 20)",
          "margin-block": "calc(var(--spacing) * 70.5) 0"
        },
        "reservations": {
          "grid-row": "3",
          "grid-column": "1 / -1",
          "display": "flex",
          "gap": "calc(var(--spacing) * 6)",
          "overflow": "auto",
          "margin-inline": "calc(var(--spacing) * 20) 0",
          "margin-block": "calc(var(--spacing) * 19.5) 0",
          "min-height": "calc(var(--spacing) * 41)"
        },
        "gallery-title": {
          "grid-row": "4",
          "grid-column": "1 / -1",
          "margin-inline": "calc(var(--spacing) * 20)",
          "margin-block": "calc(var(--spacing) * 20) calc(var(--spacing) * 8)"
        },
        "gallery": {
          "grid-row": "5",
          "grid-column": "1 / -1",
          "margin-inline": "calc(var(--spacing) * 19.5)"
        },
        "footer": {
          "grid-row": "6",
          "grid-column": "1 / -1",
          "margin-block": "calc(var(--spacing) * 20) 0"
        }
      }
    },
    {
      "name": "ListingDetail",
      "path": "/listing/rillway-cabin",
      "evidence": "Airbnb (Copy) 2371:947, approved MontanaWebsiteAssembly revision 1.",
      "responsive": "1440 px desktop. Original geometry and snapshots in my-website/figma.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "navigation",
              "component": "Navigation",
              "props": {
                "variant": "main",
                "showCompactSearch": true,
                "homeHref": "/"
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title",
          "items": [
            {
              "id": "listing-name",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "stayHeading"
              },
              "children": [
                "Rillway Cabin"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "actions",
          "items": [
            {
              "id": "share",
              "component": "Button",
              "props": {
                "presentation": "caption"
              },
              "children": [
                "Share"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "save",
              "component": "StaySave",
              "props": {},
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "photos",
          "items": [
            {
              "id": "photo-exterior",
              "image": "rillway-gallery-exterior",
              "alt": "Rillway Cabin exterior in a clearing"
            },
            {
              "id": "photo-road",
              "image": "rillway-gallery-road",
              "alt": "Approach to the cabin from the road"
            },
            {
              "id": "photo-side",
              "image": "rillway-gallery-side",
              "alt": "Side view of the rustic log cabin"
            },
            {
              "id": "photo-bunks",
              "image": "rillway-gallery-bunks",
              "alt": "Bunk beds inside Rillway Cabin"
            },
            {
              "id": "photo-fireplace",
              "image": "rillway-gallery-fireplace",
              "alt": "Fireplace in the cabin"
            }
          ]
        },
        {
          "id": "photo-label",
          "items": [
            {
              "id": "show-photos",
              "component": "Button",
              "props": {
                "presentation": "photoCaption"
              },
              "children": [
                "Show all photos"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "about",
          "items": [
            {
              "id": "about-heading",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "stayHeading"
              },
              "children": [
                "Entire cabin in Townsend, Montana"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "sleeps",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "kitBody"
              },
              "children": [
                "Up to 6 guests · 1 bunk room · 3 sets of bunk beds"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "booking",
          "items": [
            {
              "id": "reservation-card",
              "component": "Card",
              "props": {
                "presentation": "reservation"
              },
              "children": [
                {
                  "id": "reserve",
                  "component": "Button",
                  "props": {
                    "linkAppearance": "reserve",
                    "reservationLink": {
                      "href": "/booking-confirmation"
                    }
                  },
                  "children": [
                    "Reserve"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ],
              "bindings": {
                "trip": {
                  "name": "trip",
                  "purpose": "Shared Rillway Cabin prices, booking dates, and local source artwork."
                }
              }
            }
          ]
        },
        {
          "id": "guest-rating",
          "items": [
            {
              "id": "rating-art",
              "image": "kit-diamond",
              "alt": ""
            },
            {
              "id": "guest-title",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel"
              },
              "children": [
                "Guest favourite"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "guest-note",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitBody"
              },
              "children": [
                "One of the most loved cabins, according to guests"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "rating",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel"
              },
              "children": [
                "4.91 Rating"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "reviews",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel"
              },
              "children": [
                "110 Reviews"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "highlight-0",
          "items": [
            {
              "id": "hl-img-0",
              "image": "kit-diamond",
              "alt": ""
            },
            {
              "id": "hl-title-0",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel"
              },
              "children": [
                "Guest favourite"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hl-note-0",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "kitBody"
              },
              "children": [
                "A quiet forest stay that guests return to year after year."
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "highlight-1",
          "items": [
            {
              "id": "hl-img-1",
              "image": "kit-house",
              "alt": ""
            },
            {
              "id": "hl-title-1",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel"
              },
              "children": [
                "Beside Deep Creek"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hl-note-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "kitBody"
              },
              "children": [
                "Explore trails in Helena–Lewis and Clark National Forest."
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "highlight-2",
          "items": [
            {
              "id": "hl-img-2",
              "image": "kit-tags",
              "alt": ""
            },
            {
              "id": "hl-title-2",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel"
              },
              "children": [
                "A rustic cabin with a fireplace"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hl-note-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "kitBody"
              },
              "children": [
                "Bring drinking water, bedding and propane for the stove."
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "highlight-3",
          "items": [
            {
              "id": "hl-img-3",
              "image": "kit-clock",
              "alt": ""
            },
            {
              "id": "hl-title-3",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel"
              },
              "children": [
                "Unplug in the forest"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hl-note-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "kitBody"
              },
              "children": [
                "There is no electricity or running water at this cabin."
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "highlight-4",
          "items": [
            {
              "id": "hl-img-4",
              "image": "kit-guesthouse",
              "alt": ""
            },
            {
              "id": "hl-title-4",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "kitLabel"
              },
              "children": [
                "Hosted by the forest cabin team"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hl-note-4",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "kitBody"
              },
              "children": [
                "Montana cabin stays · Townsend, Montana"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "description",
          "items": [
            {
              "id": "translated",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "translated-text",
                  "component": "Text",
                  "props": {
                    "as": "p",
                    "variant": "kitBody"
                  },
                  "children": [
                    "Some information has been automatically translated.  Show original"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "forest",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "A log cabin beside Deep Creek in the Helena–Lewis and Clark National Forest. The fireplace insert warms the room after an afternoon on the trail."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "forest-two",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "The bunk room sleeps up to six guests. Pack bedding and drinking water for a peaceful stay off the grid."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "read-more",
              "component": "Button",
              "props": {
                "presentation": "caption"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep-title",
          "items": [
            {
              "id": "sleep-heading",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "stayHeading"
              },
              "children": [
                "Where you’ll sleep"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep",
          "items": [
            {
              "id": "sleep-bunks",
              "component": "Card",
              "props": {
                "presentation": "sleep"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "staySummary": {
                  "name": "bunks",
                  "purpose": "Bunk room photo and description."
                }
              }
            },
            {
              "id": "sleep-beds",
              "component": "Card",
              "props": {
                "presentation": "sleep"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "staySummary": {
                  "name": "beds",
                  "purpose": "Bunk room photo and description."
                }
              }
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "site-footer",
              "component": "Footer",
              "props": {
                "title": "Inspiration for future getaways",
                "topics": [
                  "Popular",
                  "Arts & culture",
                  "Beach",
                  "Mountains",
                  "Outdoors",
                  "Things to do",
                  "Travel tips & inspiration",
                  "Airbnb-friendly apartments"
                ],
                "destinations": [
                  {
                    "name": "Whitefish",
                    "description": "Cabin rentals"
                  },
                  {
                    "name": "Missoula",
                    "description": "Apartment rentals"
                  },
                  {
                    "name": "Helena",
                    "description": "Historic stays"
                  },
                  {
                    "name": "West Glacier",
                    "description": "Lodge rentals"
                  },
                  {
                    "name": "Flathead Lake",
                    "description": "Lakeside stays"
                  },
                  {
                    "name": "Bigfork",
                    "description": "Cottage rentals"
                  },
                  {
                    "name": "Bozeman",
                    "description": "Guest suites"
                  },
                  {
                    "name": "Livingston",
                    "description": "Riverside stays"
                  },
                  {
                    "name": "Red Lodge",
                    "description": "Mountain stays"
                  },
                  {
                    "name": "Big Sky",
                    "description": "Chalet rentals"
                  },
                  {
                    "name": "Gardiner",
                    "description": "Gateway stays"
                  },
                  {
                    "name": "Townsend",
                    "description": "Forest cabins"
                  },
                  {
                    "name": "Kalispell",
                    "description": "Vacation rentals"
                  },
                  {
                    "name": "Seeley Lake",
                    "description": "Lakeside cabins"
                  },
                  {
                    "name": "Columbia Falls",
                    "description": "Family stays"
                  },
                  {
                    "name": "Ennis",
                    "description": "Fishing retreats"
                  },
                  {
                    "name": "Choteau",
                    "description": "Prairie stays"
                  }
                ],
                "groups": [
                  {
                    "title": "Support",
                    "labels": [
                      "Help Center",
                      "Get help with a safety issue",
                      "AirCover",
                      "Travel insurance",
                      "Anti-discrimination",
                      "Disability support",
                      "Cancellation options",
                      "Report a neighborhood concern"
                    ]
                  },
                  {
                    "title": "Hosting",
                    "labels": [
                      "Airbnb your home",
                      "Airbnb your experience",
                      "Airbnb your service",
                      "AirCover for Hosts",
                      "Hosting resources",
                      "Community forum",
                      "Hosting responsibly",
                      "Airbnb-friendly apartments",
                      "Join a free hosting class",
                      "Find a co-host",
                      "Refer a host"
                    ]
                  },
                  {
                    "title": "Airbnb",
                    "labels": [
                      "2026 Summer Release",
                      "Newsroom",
                      "Careers",
                      "Investors",
                      "Gift cards",
                      "Airbnb.org emergency stays"
                    ]
                  }
                ],
                "copyright": "© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap",
                "legal": [
                  "English (US)",
                  "$ USD",
                  "Facebook",
                  "X",
                  "Instagram"
                ]
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "max-width": "var(--spacing-navigation-header-width)",
          "margin-inline": "auto",
          "grid-template-columns": "80fr 80fr 652fr 95fr 373fr 80fr 80fr",
          "grid-template-rows": "auto calc(var(--spacing) * 26.5) auto calc(var(--spacing) * 19) minmax(calc(var(--spacing) * 29),auto) minmax(calc(var(--spacing) * 29),auto) repeat(5,minmax(calc(var(--spacing) * 14),auto)) calc(var(--spacing) * 38.25) minmax(calc(var(--spacing) * 92),auto) calc(var(--spacing) * 19.5) auto calc(var(--spacing) * 72.75) auto"
        },
        "header": {
          "grid-row": "1",
          "grid-column": "1 / -1"
        },
        "title": {
          "grid-row": "2",
          "grid-column": "2 / 6",
          "align-self": "center"
        },
        "actions": {
          "grid-row": "2",
          "grid-column": "5 / 7",
          "display": "flex",
          "align-self": "center",
          "justify-content": "end",
          "margin-inline": "0 calc(var(--spacing) * 11.75)",
          "gap": "calc(var(--spacing) * 6)"
        },
        "photos": {
          "grid-row": "3",
          "grid-column": "2 / 7",
          "display": "grid",
          "grid-template-columns": "640fr 312fr 312fr",
          "gap": "calc(var(--spacing) * 2)"
        },
        "photo-exterior": {
          "display": "block",
          "width": "100%",
          "grid-column": "1",
          "grid-row": "1 / 3"
        },
        "photo-road": {
          "display": "block",
          "width": "100%",
          "grid-column": "2",
          "grid-row": "1"
        },
        "photo-side": {
          "display": "block",
          "width": "100%",
          "grid-column": "2",
          "grid-row": "2"
        },
        "photo-bunks": {
          "display": "block",
          "width": "100%",
          "grid-column": "3",
          "grid-row": "1"
        },
        "photo-fireplace": {
          "display": "block",
          "width": "100%",
          "grid-column": "3",
          "grid-row": "2"
        },
        "photo-label": {
          "grid-row": "3",
          "grid-column": "5 / 7",
          "align-self": "end",
          "justify-items": "end",
          "display": "grid",
          "margin-inline": "0 calc(var(--spacing) * 8.75)",
          "margin-block": "0 calc(var(--spacing) * 5.25)"
        },
        "about": {
          "grid-row": "5",
          "grid-column": "3 / 4",
          "display": "grid",
          "align-content": "center",
          "gap": "calc(var(--spacing) * 1.5)"
        },
        "booking": {
          "grid-row": "5 / 12",
          "grid-column": "5 / 6",
          "align-self": "start",
          "margin-block": "calc(var(--spacing) * 1) 0"
        },
        "guest-rating": {
          "grid-row": "6",
          "grid-column": "3 / 4",
          "display": "grid",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr 2.8fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 4.5)",
          "align-items": "center",
          "padding-inline": "calc(var(--spacing) * 5)",
          "align-self": "start",
          "min-height": "calc(var(--spacing) * 22.75)"
        },
        "rating-art": {
          "width": "calc(var(--spacing) * 8)"
        },
        "highlight-0": {
          "grid-row": "7",
          "grid-column": "3 / 4",
          "display": "grid",
          "align-content": "start",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "row-gap": "calc(var(--spacing) * 0.75)"
        },
        "hl-img-0": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "highlight-1": {
          "grid-row": "8",
          "grid-column": "3 / 4",
          "display": "grid",
          "align-content": "start",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "row-gap": "calc(var(--spacing) * 0.75)"
        },
        "hl-img-1": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "highlight-2": {
          "grid-row": "9",
          "grid-column": "3 / 4",
          "display": "grid",
          "align-content": "start",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "row-gap": "calc(var(--spacing) * 0.75)"
        },
        "hl-img-2": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "highlight-3": {
          "grid-row": "10",
          "grid-column": "3 / 4",
          "display": "grid",
          "align-content": "start",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "row-gap": "calc(var(--spacing) * 0.75)"
        },
        "hl-img-3": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "highlight-4": {
          "grid-row": "11",
          "grid-column": "3 / 4",
          "display": "grid",
          "align-content": "start",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "row-gap": "calc(var(--spacing) * 0.75)"
        },
        "hl-img-4": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "description": {
          "grid-row": "13",
          "grid-column": "3 / 4",
          "display": "grid",
          "align-content": "start",
          "justify-items": "start",
          "gap": "calc(var(--spacing) * 6)"
        },
        "sleep-title": {
          "grid-row": "14",
          "grid-column": "3 / 4",
          "align-self": "center"
        },
        "sleep": {
          "grid-row": "15",
          "grid-column": "3 / 4",
          "display": "grid",
          "grid-template-columns": "repeat(2,minmax(0,1fr))",
          "gap": "calc(var(--spacing) * 3.25)"
        },
        "footer": {
          "grid-row": "17",
          "grid-column": "1 / -1"
        }
      }
    },
    {
      "name": "BookingConfirmation",
      "path": "/booking-confirmation",
      "evidence": "Airbnb (Copy) 2371:1083, approved MontanaWebsiteAssembly revision 1.",
      "responsive": "1440 px desktop. Original geometry and snapshots in my-website/figma.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "navigation",
              "component": "Navigation",
              "props": {
                "variant": "main",
                "showCompactSearch": false,
                "homeHref": "/"
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title",
          "items": [
            {
              "id": "back",
              "component": "Button",
              "props": {
                "linkAppearance": "back",
                "reservationLink": {
                  "href": "/listing/rillway-cabin"
                }
              },
              "children": [
                "Back"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "confirm-heading",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "stayHeading"
              },
              "children": [
                "Booking confirmation"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "panels",
          "items": [
            {
              "id": "steps",
              "component": "Accordion",
              "props": {
                "presentation": "booking",
                "items": [
                  {
                    "id": "confirmed",
                    "title": "1. Booking confirmed",
                    "content": "Rillway Cabin · Townsend, Montana\n\nDec 12 – 17, 2026 · 5 nights · 1 guest\n\nClassroom booking preview. No reservation was made and no payment was taken."
                  },
                  {
                    "id": "trip",
                    "title": "2. Trip details",
                    "content": "Check-in: December 12, 2026\nCheckout: December 17, 2026\n5 nights · 1 guest · Total: $2,400 USD"
                  },
                  {
                    "id": "before",
                    "title": "3. Before you go",
                    "content": "Bring your own drinking water, bedding and propane for the stove. This rustic cabin has no electricity or running water."
                  }
                ],
                "defaultOpen": [
                  "confirmed"
                ],
                "contentItemId": "confirmed"
              },
              "children": [
                {
                  "id": "return-home",
                  "component": "Button",
                  "props": {
                    "linkAppearance": "backToStays",
                    "reservationLink": {
                      "href": "/"
                    }
                  },
                  "children": [
                    "Back to stays"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "receipt",
          "items": [
            {
              "id": "booking-receipt",
              "component": "Card",
              "props": {
                "presentation": "receipt"
              },
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "trip": {
                  "name": "trip",
                  "purpose": "Shared Rillway Cabin prices, booking dates, and local source artwork."
                }
              }
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "site-footer",
              "component": "Footer",
              "props": {
                "title": "Inspiration for future getaways",
                "topics": [
                  "Popular",
                  "Arts & culture",
                  "Beach",
                  "Mountains",
                  "Outdoors",
                  "Things to do",
                  "Travel tips & inspiration",
                  "Airbnb-friendly apartments"
                ],
                "destinations": [
                  {
                    "name": "Whitefish",
                    "description": "Cabin rentals"
                  },
                  {
                    "name": "Missoula",
                    "description": "Apartment rentals"
                  },
                  {
                    "name": "Helena",
                    "description": "Historic stays"
                  },
                  {
                    "name": "West Glacier",
                    "description": "Lodge rentals"
                  },
                  {
                    "name": "Flathead Lake",
                    "description": "Lakeside stays"
                  },
                  {
                    "name": "Bigfork",
                    "description": "Cottage rentals"
                  },
                  {
                    "name": "Bozeman",
                    "description": "Guest suites"
                  },
                  {
                    "name": "Livingston",
                    "description": "Riverside stays"
                  },
                  {
                    "name": "Red Lodge",
                    "description": "Mountain stays"
                  },
                  {
                    "name": "Big Sky",
                    "description": "Chalet rentals"
                  },
                  {
                    "name": "Gardiner",
                    "description": "Gateway stays"
                  },
                  {
                    "name": "Townsend",
                    "description": "Forest cabins"
                  },
                  {
                    "name": "Kalispell",
                    "description": "Vacation rentals"
                  },
                  {
                    "name": "Seeley Lake",
                    "description": "Lakeside cabins"
                  },
                  {
                    "name": "Columbia Falls",
                    "description": "Family stays"
                  },
                  {
                    "name": "Ennis",
                    "description": "Fishing retreats"
                  },
                  {
                    "name": "Choteau",
                    "description": "Prairie stays"
                  }
                ],
                "groups": [
                  {
                    "title": "Support",
                    "labels": [
                      "Help Center",
                      "Get help with a safety issue",
                      "AirCover",
                      "Travel insurance",
                      "Anti-discrimination",
                      "Disability support",
                      "Cancellation options",
                      "Report a neighborhood concern"
                    ]
                  },
                  {
                    "title": "Hosting",
                    "labels": [
                      "Airbnb your home",
                      "Airbnb your experience",
                      "Airbnb your service",
                      "AirCover for Hosts",
                      "Hosting resources",
                      "Community forum",
                      "Hosting responsibly",
                      "Airbnb-friendly apartments",
                      "Join a free hosting class",
                      "Find a co-host",
                      "Refer a host"
                    ]
                  },
                  {
                    "title": "Airbnb",
                    "labels": [
                      "2026 Summer Release",
                      "Newsroom",
                      "Careers",
                      "Investors",
                      "Gift cards",
                      "Airbnb.org emergency stays"
                    ]
                  }
                ],
                "copyright": "© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap",
                "legal": [
                  "English (US)",
                  "$ USD",
                  "Facebook",
                  "X",
                  "Instagram"
                ]
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "max-width": "var(--spacing-navigation-header-width)",
          "margin-inline": "auto",
          "grid-template-columns": "144fr 71fr 540fr 80fr 394fr 211fr",
          "grid-template-rows": "auto calc(var(--spacing) * 31.75) minmax(calc(var(--spacing) * 231.5),auto) auto"
        },
        "header": {
          "grid-row": "1",
          "grid-column": "1 / -1"
        },
        "title": {
          "grid-row": "2",
          "grid-column": "2 / 6",
          "display": "flex",
          "gap": "calc(var(--spacing) * 6)",
          "align-items": "center"
        },
        "panels": {
          "grid-row": "3",
          "grid-column": "3 / 4"
        },
        "receipt": {
          "grid-row": "3",
          "grid-column": "5 / 6"
        },
        "footer": {
          "grid-row": "4",
          "grid-column": "1 / -1"
        }
      }
    }
  ]
}
```
