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

This machine-readable projection of the student-approved assembly plan covers the currently mapped sections. The full visual targets and interaction scope remain in MontanaWebsiteAssembly.md. The reservation and confirmation card variants, matching typography, and the controlled filter and accordion action compositions still require exact mappings. A static page pass for this projection is an intermediate verification.

```page-spec
{
  "title": "Montana Stays",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "0f6def6d2ac3267fa04dd320b2fc96b18f932eac535b61ebf448ff23f5ef67fe",
      "cssHash": "ee751be69a21acd8dab8c59e892c88df5b4d6eaa1334fe9df89695bf906d34ff",
      "dependencyHash": "322f2b4f6aae44e49b4f2a1d7fb5720995f58a6b7e3e0295439541ec6e62df2f",
      "tokensHash": "274d3396feaf1d8fc22b966300f60ac559a90ceaa2228b51a264db9bcf2cf2ed"
    },
    "Card": {
      "codeHash": "22ea6729959564aa9440cd0d05f1b44ce3b4812cdda1e08e2341b37a1c918d5c",
      "cssHash": "6da59c0c00945432f058e9b661ae7a803eaffb87ae3d5258391892e2c8c0ff88",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "274d3396feaf1d8fc22b966300f60ac559a90ceaa2228b51a264db9bcf2cf2ed"
    },
    "Button": {
      "codeHash": "0123937e26d9b186d9d02cf47624c8c28f83cd4848e8e7edcfc53ac1660a31e7",
      "cssHash": "e4af230625793c9889765f1d160cfcfe1489f020dc9d345e31a87a3bc810449c",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "274d3396feaf1d8fc22b966300f60ac559a90ceaa2228b51a264db9bcf2cf2ed"
    },
    "Accordion": {
      "codeHash": "453f5b25588e9ec3fd4cc0681db989b8d27995e18c2aa0913db2fcd5485a70f0",
      "cssHash": "3b68a0d75047f813fb510fa3421eddb5ad2cb5d8caad8fc6d3f77e2292cabcba",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "274d3396feaf1d8fc22b966300f60ac559a90ceaa2228b51a264db9bcf2cf2ed"
    },
    "Link": {
      "codeHash": "ba1450fad078c3374a5c0482b00fc1075623c3e882128888a598c7302d50049f",
      "cssHash": "b8114ab163454695c8777a8beb5f1c6a561ff8a8f5847b5d9f9f8a9e53d683a6",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "274d3396feaf1d8fc22b966300f60ac559a90ceaa2228b51a264db9bcf2cf2ed"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "274d3396feaf1d8fc22b966300f60ac559a90ceaa2228b51a264db9bcf2cf2ed"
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
                "variant": "title"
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
          "id": "services",
          "items": [
            {
              "id": "service-icon-0",
              "image": "kit-diamond",
              "alt": ""
            },
            {
              "id": "service-0",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "All"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "service-icon-1",
              "image": "kit-house",
              "alt": ""
            },
            {
              "id": "service-1",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Homes"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "service-icon-2",
              "image": "kit-hotel",
              "alt": ""
            },
            {
              "id": "service-2",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Hotels"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "service-icon-3",
              "image": "kit-clock",
              "alt": ""
            },
            {
              "id": "service-3",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Experiences"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "service-icon-4",
              "image": "kit-tags",
              "alt": ""
            },
            {
              "id": "service-4",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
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
          "id": "gallery-title",
          "items": [
            {
              "id": "home-gallery-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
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
              "id": "stay-1",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay1",
                  "purpose": "Render Rillway Cabin with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-2",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay2",
                  "purpose": "Render Ninko Cabin with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-3",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay3",
                  "purpose": "Render Schnaus Cabin with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-4",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay4",
                  "purpose": "Render Kenck Cabin with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-5",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay5",
                  "purpose": "Render Garnet Mountain Lookout with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-6",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay6",
                  "purpose": "Render Mission Lookout with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-7",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay7",
                  "purpose": "Render Big Creek Baldy Lookout with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-8",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay8",
                  "purpose": "Render Miller Cabin with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-9",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay9",
                  "purpose": "Render Lake McDonald Lodge with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-10",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay10",
                  "purpose": "Render Many Glacier Lodge with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-11",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay11",
                  "purpose": "Render Cedar Hall Lodge with its final Montana gallery data and local photo."
                }
              }
            },
            {
              "id": "stay-12",
              "component": "Card",
              "props": {},
              "children": [],
              "states": [
                "default"
              ],
              "bindings": {
                "listing": {
                  "name": "stay12",
                  "purpose": "Render Ptarmigan Trail Lodge with its final Montana gallery data and local photo."
                }
              }
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspire-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "destinations",
          "items": [
            {
              "id": "city-0",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Whitefish"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-0",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Cabin rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-1",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Missoula"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-1",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-2",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Helena"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-2",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Historic stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-3",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "West Glacier"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-3",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lodge rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-4",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Flathead Lake"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-4",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lakeside stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-5",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Bigfork"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-5",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-6",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Bozeman"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-6",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Guest suites"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-7",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Livingston"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-7",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Riverside stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-8",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Red Lodge"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-8",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Mountain stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-9",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Big Sky"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-9",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Chalet rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-10",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Gardiner"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-10",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Gateway stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-11",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Townsend"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-11",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Forest cabins"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-12",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Kalispell"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-12",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-13",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Seeley Lake"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-13",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lakeside cabins"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-14",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Columbia Falls"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-14",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Family stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-15",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Ennis"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-15",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Fishing retreats"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-16",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Choteau"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-16",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Prairie stays"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-support",
          "items": [
            {
              "id": "footer-title-0",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Travel insurance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-6",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-7",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Report a neighborhood concern"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-hosting",
          "items": [
            {
              "id": "footer-title-1",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Community forum"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-6",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-7",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb-friendly apartments"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-8",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-9",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-10",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Refer a host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-airbnb",
          "items": [
            {
              "id": "footer-title-2",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "legal",
          "items": [
            {
              "id": "copyright",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "English (US)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "$ USD"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Facebook"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "X"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Instagram"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "max-width": "var(--spacing-navigation-header-width)",
          "margin-inline": "auto",
          "display": "grid",
          "grid-template-columns": "repeat(3,minmax(0,1fr))"
        },
        "header": {
          "grid-column": "1 / -1"
        },
        "hero": {
          "grid-column": "1 / -1",
          "grid-row": "2 / 5"
        },
        "welcome": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "2",
          "align-self": "start"
        },
        "services": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "align-items": "center",
          "grid-row": "3",
          "align-self": "center",
          "grid-auto-flow": "column",
          "grid-template-rows": "auto auto",
          "grid-template-columns": "repeat(5,calc(var(--spacing) * 21))",
          "align-content": "center",
          "justify-content": "start",
          "justify-items": "center",
          "row-gap": "calc(var(--spacing) * 1)"
        },
        "search": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "4",
          "align-self": "center"
        },
        "gallery-title": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)"
        },
        "gallery": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-template-columns": "repeat(4,minmax(0,1fr))",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 10)"
        },
        "inspiration": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "margin-block": "calc(var(--spacing) * 14) 0",
          "grid-row": "7"
        },
        "destinations": {
          "display": "grid",
          "grid-template-columns": "repeat(6,minmax(0,1fr))",
          "grid-template-rows": "repeat(6,auto)",
          "grid-auto-flow": "column",
          "row-gap": "calc(var(--spacing) * 1)",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "grid-column": "1 / -1",
          "grid-row": "8"
        },
        "footer-support": {
          "grid-column": "1 / span 1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "9",
          "align-content": "start"
        },
        "footer-hosting": {
          "grid-column": "2 / span 1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "9",
          "align-content": "start"
        },
        "footer-airbnb": {
          "grid-column": "3 / span 1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "9",
          "align-content": "start"
        },
        "legal": {
          "grid-column": "1 / -1",
          "display": "flex",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 5)",
          "flex-wrap": "wrap",
          "justify-content": "space-between",
          "margin-block": "calc(var(--spacing) * 8)",
          "grid-row": "10"
        },
        "hero-photo": {
          "width": "100%"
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
              "id": "rillway-heading",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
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
          "id": "about",
          "items": [
            {
              "id": "about-heading",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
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
                "variant": "body"
              },
              "children": [
                "Up to 6 guests · 1 bunk room · 3 sets of bunk beds"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-score",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "4.91 Rating · 110 Reviews"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dates",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Dec 12 – 17, 2026 · 5 nights · 1 guest"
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
              "id": "price",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "$440 night"
              ],
              "states": [
                "default"
              ]
            },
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
            },
            {
              "id": "charged",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "You won’t be charged yet"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "price-details",
          "items": [
            {
              "id": "fee-k-0",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$500 × 5 nights"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-v-0",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$2,500"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-k-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Long stay discount"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-v-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "-$300"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-k-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Cleaning fee"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-v-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$200"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-k-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Service fee"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-v-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$0"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "total-label",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Total before taxes"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "total",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$2,400"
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
                "as": "p",
                "variant": "body"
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
                "variant": "body-sm"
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
                "as": "p",
                "variant": "body"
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
                "variant": "body-sm"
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
                "as": "p",
                "variant": "body"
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
                "variant": "body-sm"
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
                "as": "p",
                "variant": "body"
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
                "variant": "body-sm"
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
                "as": "p",
                "variant": "body"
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
                "variant": "body-sm"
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
                "variant": "title"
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
              "id": "sleep-one",
              "image": "rillway-gallery-bunks",
              "alt": "Bunk beds in the cabin"
            },
            {
              "id": "sleep-two",
              "image": "rillway-gallery-bunks",
              "alt": "A second detail of the same bunk room"
            },
            {
              "id": "bunk",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Bunk room · 3 sets of bunk beds"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bedding",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Bunk arrangement · Bring your own bedding"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspire-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "destinations",
          "items": [
            {
              "id": "city-0",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Whitefish"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-0",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Cabin rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-1",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Missoula"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-1",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-2",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Helena"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-2",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Historic stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-3",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "West Glacier"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-3",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lodge rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-4",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Flathead Lake"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-4",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lakeside stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-5",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Bigfork"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-5",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-6",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Bozeman"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-6",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Guest suites"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-7",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Livingston"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-7",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Riverside stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-8",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Red Lodge"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-8",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Mountain stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-9",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Big Sky"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-9",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Chalet rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-10",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Gardiner"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-10",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Gateway stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-11",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Townsend"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-11",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Forest cabins"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-12",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Kalispell"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-12",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-13",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Seeley Lake"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-13",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lakeside cabins"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-14",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Columbia Falls"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-14",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Family stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-15",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Ennis"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-15",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Fishing retreats"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-16",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Choteau"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-16",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Prairie stays"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-support",
          "items": [
            {
              "id": "footer-title-0",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Travel insurance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-6",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-7",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Report a neighborhood concern"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-hosting",
          "items": [
            {
              "id": "footer-title-1",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Community forum"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-6",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-7",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb-friendly apartments"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-8",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-9",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-10",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Refer a host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-airbnb",
          "items": [
            {
              "id": "footer-title-2",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "legal",
          "items": [
            {
              "id": "copyright",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "English (US)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "$ USD"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Facebook"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "X"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Instagram"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "max-width": "var(--spacing-navigation-header-width)",
          "margin-inline": "auto",
          "display": "grid",
          "grid-template-columns": "repeat(18,minmax(0,1fr))"
        },
        "header": {
          "grid-column": "1 / -1"
        },
        "title": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)"
        },
        "photos": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 2)",
          "grid-template-columns": "2fr 1fr 1fr"
        },
        "about": {
          "grid-column": "3 / 11",
          "display": "grid",
          "padding-inline": "0",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "4",
          "align-content": "start"
        },
        "booking": {
          "grid-column": "12 / 17",
          "display": "grid",
          "padding-inline": "0",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "4"
        },
        "price-details": {
          "grid-column": "12 / 17",
          "display": "grid",
          "padding-inline": "0",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "5 / 9",
          "grid-template-columns": "1fr auto",
          "align-content": "start"
        },
        "sleep-title": {
          "grid-column": "3 / 12",
          "display": "grid",
          "padding-inline": "0",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "11"
        },
        "sleep": {
          "grid-column": "3 / 12",
          "display": "grid",
          "padding-inline": "0",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "justify-items": "start",
          "grid-row": "12",
          "grid-template-columns": "repeat(2,minmax(0,1fr))"
        },
        "inspiration": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "margin-block": "calc(var(--spacing) * 14) 0",
          "grid-row": "13"
        },
        "destinations": {
          "display": "grid",
          "grid-template-columns": "repeat(6,minmax(0,1fr))",
          "grid-template-rows": "repeat(6,auto)",
          "grid-auto-flow": "column",
          "row-gap": "calc(var(--spacing) * 1)",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "grid-column": "1 / -1",
          "grid-row": "14"
        },
        "footer-support": {
          "grid-column": "1 / span 6",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "15",
          "align-content": "start"
        },
        "footer-hosting": {
          "grid-column": "7 / span 6",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "15",
          "align-content": "start"
        },
        "footer-airbnb": {
          "grid-column": "13 / span 6",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "15",
          "align-content": "start"
        },
        "legal": {
          "grid-column": "1 / -1",
          "display": "flex",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 5)",
          "flex-wrap": "wrap",
          "justify-content": "space-between",
          "margin-block": "calc(var(--spacing) * 8)",
          "grid-row": "16"
        },
        "photo-exterior": {
          "width": "100%",
          "grid-row": "1 / 3"
        },
        "photo-road": {
          "width": "100%"
        },
        "photo-side": {
          "width": "100%",
          "grid-row": "2",
          "grid-column": "2"
        },
        "photo-bunks": {
          "width": "100%",
          "grid-row": "1",
          "grid-column": "3"
        },
        "photo-fireplace": {
          "width": "100%"
        },
        "highlight-0": {
          "display": "grid",
          "grid-column": "3 / 11",
          "grid-row": "5",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 2)"
        },
        "hl-img-0": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "highlight-1": {
          "display": "grid",
          "grid-column": "3 / 11",
          "grid-row": "6",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 2)"
        },
        "hl-img-1": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "highlight-2": {
          "display": "grid",
          "grid-column": "3 / 11",
          "grid-row": "7",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 2)"
        },
        "hl-img-2": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "highlight-3": {
          "display": "grid",
          "grid-column": "3 / 11",
          "grid-row": "8",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 2)"
        },
        "hl-img-3": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "highlight-4": {
          "display": "grid",
          "grid-column": "3 / 11",
          "grid-row": "9",
          "grid-template-columns": "calc(var(--spacing) * 8) 1fr",
          "column-gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 2)"
        },
        "hl-img-4": {
          "width": "calc(var(--spacing) * 8)",
          "grid-row": "1 / 3"
        },
        "description": {
          "grid-column": "3 / 11",
          "grid-row": "10",
          "display": "grid",
          "gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 12)"
        },
        "sleep-one": {
          "width": "100%"
        },
        "sleep-two": {
          "width": "100%"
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
              "component": "Link",
              "props": {
                "href": "/listing/rillway-cabin",
                "variant": "footer"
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
                "variant": "title"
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
                ]
              },
              "children": [],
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
              "id": "receipt-thumb",
              "image": "rillway-cabin-exterior",
              "alt": "Rillway Cabin exterior"
            },
            {
              "id": "receipt-name",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Rillway Cabin"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "receipt-type",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Entire cabin"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-score",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "4.91 Rating · 110 Reviews"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dates",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Dec 12 – 17, 2026 · 5 nights · 1 guest"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-k-0",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$500 × 5 nights"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-v-0",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$2,500"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-k-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Long stay discount"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-v-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "-$300"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-k-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Cleaning fee"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-v-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$200"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-k-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Service fee"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fee-v-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$0"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "total-label",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Total (USD)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "total",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "$2,400"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "cancel-head",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Cancellation information"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "cancel",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Review the cabin policy before making a reservation."
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspire-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "destinations",
          "items": [
            {
              "id": "city-0",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Whitefish"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-0",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Cabin rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-1",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Missoula"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-1",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Apartment rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-2",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Helena"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-2",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Historic stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-3",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "West Glacier"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-3",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lodge rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-4",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Flathead Lake"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-4",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lakeside stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-5",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Bigfork"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-5",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Cottage rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-6",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Bozeman"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-6",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Guest suites"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-7",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Livingston"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-7",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Riverside stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-8",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Red Lodge"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-8",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Mountain stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-9",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Big Sky"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-9",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Chalet rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-10",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Gardiner"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-10",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Gateway stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-11",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Townsend"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-11",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Forest cabins"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-12",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Kalispell"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-12",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Vacation rentals"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-13",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Seeley Lake"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-13",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Lakeside cabins"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-14",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Columbia Falls"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-14",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Family stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-15",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Ennis"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-15",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Fishing retreats"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-16",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Choteau"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "lodging-16",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "Prairie stays"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-support",
          "items": [
            {
              "id": "footer-title-0",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Travel insurance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-6",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-0-7",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Report a neighborhood concern"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-hosting",
          "items": [
            {
              "id": "footer-title-1",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Community forum"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-6",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-7",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb-friendly apartments"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-8",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-9",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-1-10",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Refer a host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-airbnb",
          "items": [
            {
              "id": "footer-title-2",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "foot-2-5",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "legal",
          "items": [
            {
              "id": "copyright",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-0",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "English (US)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-1",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "$ USD"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-2",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Facebook"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-3",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "X"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "legal-4",
              "component": "Link",
              "props": {
                "variant": "footer"
              },
              "children": [
                "Instagram"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "max-width": "var(--spacing-navigation-header-width)",
          "margin-inline": "auto",
          "display": "grid",
          "grid-template-columns": "repeat(18,minmax(0,1fr))"
        },
        "header": {
          "grid-column": "1 / -1"
        },
        "title": {
          "grid-column": "3 / 17",
          "display": "flex",
          "padding-inline": "0",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "align-items": "center"
        },
        "panels": {
          "grid-column": "4 / 11",
          "display": "grid",
          "padding-inline": "0",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "3",
          "max-width": "calc(var(--spacing) * 135)",
          "margin-inline": "auto",
          "width": "100%",
          "align-content": "start"
        },
        "receipt": {
          "grid-column": "12 / 17",
          "display": "grid",
          "padding-inline": "0",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "3",
          "align-content": "start"
        },
        "inspiration": {
          "grid-column": "1 / -1",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "margin-block": "calc(var(--spacing) * 14) 0",
          "grid-row": "4"
        },
        "destinations": {
          "display": "grid",
          "grid-template-columns": "repeat(6,minmax(0,1fr))",
          "grid-template-rows": "repeat(6,auto)",
          "grid-auto-flow": "column",
          "row-gap": "calc(var(--spacing) * 1)",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "grid-column": "1 / -1",
          "grid-row": "5"
        },
        "footer-support": {
          "grid-column": "1 / span 6",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "6",
          "align-content": "start"
        },
        "footer-hosting": {
          "grid-column": "7 / span 6",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "6",
          "align-content": "start"
        },
        "footer-airbnb": {
          "grid-column": "13 / span 6",
          "display": "grid",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 3)",
          "grid-row": "6",
          "align-content": "start"
        },
        "legal": {
          "grid-column": "1 / -1",
          "display": "flex",
          "padding-inline": "var(--spacing-navigation-header-inset)",
          "padding-block": "calc(var(--spacing) * 6)",
          "gap": "calc(var(--spacing) * 5)",
          "flex-wrap": "wrap",
          "justify-content": "space-between",
          "margin-block": "calc(var(--spacing) * 8)",
          "grid-row": "7"
        },
        "receipt-thumb": {
          "width": "calc(var(--spacing) * 26)"
        }
      }
    }
  ]
}
```
