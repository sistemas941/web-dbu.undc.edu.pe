// Contenido de las páginas de servicio, extraído del diseño "Web DBU UNDC".
// Para editar textos, cambia los valores aquí: las páginas se generan a partir de estos datos.
import type { Service } from "./types";

export const services: Service[] = [
  {
    "slug": "seguimiento-al-graduado",
    "name": "Seguimiento al Graduado",
    "summary": "Orientación profesional, bolsa de trabajo y formación continua para egresados.",
    "theme": {
      "brand": "#16A39A",
      "accent": "#117C75",
      "tint": "#E8F6F5",
      "dots": "w",
      "ink": "#ffffff"
    },
    "cardImage": {
      "src": "/images/servicios/seguimiento-al-graduado-logo-blanco.png",
      "width": 1434,
      "height": 518
    },
    "heroImage": {
      "src": "/images/servicios/seguimiento-al-graduado-logo-blanco.png",
      "width": 1434,
      "height": 518
    },
    "heroAlt": "Unidad de Seguimiento al Graduado – UNDC",
    "eyebrow": "Servicio de la DBU",
    "title": "Te acompañamos después de la universidad",
    "intro": "Acompañamos a egresados y graduados de la UNDC en su inserción laboral y en su formación continua: orientación profesional, ofertas de empleo, talleres y encuentros de graduados.",
    "primaryCta": {
      "label": "Actualiza tus datos",
      "href": "https://forms.gle/Rt5EfDKF49QNsvgHA"
    },
    "secondaryCta": {
      "label": "Ver bolsa de trabajo",
      "href": "#ofrecemos"
    },
    "info": [
      {
        "label": "Horario",
        "value": "Lunes a viernes, 8:00 a. m. – 9:00 p. m.",
        "icon": [
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "12",
              "r": "9"
            }
          },
          {
            "t": "path",
            "a": {
              "d": "M12 7v5l3 2"
            }
          }
        ]
      },
      {
        "label": "Dónde",
        "value": "Dirección de Bienestar Universitario",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
            }
          },
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "10",
              "r": "2.5"
            }
          }
        ]
      },
      {
        "label": "Contacto",
        "value": "seguimientoalgraduado@undc.edu.pe · WhatsApp 983 756 469",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            }
          }
        ]
      }
    ],
    "subsections": [
      {
        "label": "Bolsa de trabajo",
        "route": "/seguimiento-al-graduado/bolsa-de-trabajo"
      },
      {
        "label": "Encuestas",
        "route": "/seguimiento-al-graduado/encuestas"
      },
      {
        "label": "Talleres y cursos",
        "route": "/seguimiento-al-graduado/talleres"
      },
      {
        "label": "Reglamentos",
        "route": "/seguimiento-al-graduado/reglamentos"
      }
    ],
    "offer": {
      "eyebrow": "Qué ofrecemos",
      "title": "Servicios para ti",
      "lead": null,
      "items": [
        {
          "title": "Orientación profesional",
          "text": "Asesoría personalizada para preparar tu búsqueda de empleo.",
          "icon": [
            {
              "t": "rect",
              "a": {
                "x": "3",
                "y": "7",
                "width": "18",
                "height": "13",
                "rx": "2"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"
              }
            }
          ]
        },
        {
          "title": "Bolsa de trabajo",
          "text": "Ofertas laborales dirigidas a egresados de la UNDC.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "11",
                "cy": "11",
                "r": "7"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "m20 20-4-4"
              }
            }
          ]
        },
        {
          "title": "Talleres y cursos",
          "text": "Formación gratuita para seguir creciendo después de egresar.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M4 19V5M8 7h7"
              }
            }
          ]
        },
        {
          "title": "Encuentros de graduados",
          "text": "Actividades de confraternización entre promociones.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "9",
                "cy": "8",
                "r": "3.5"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"
              }
            }
          ]
        },
        {
          "title": "Encuestas",
          "text": "Actualiza tus datos como egresado; los empleadores también opinan.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "title": "Reporte anual",
          "text": "Datos de egresados, bachilleres y titulados de cada año.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "12",
                "cy": "12",
                "r": "9"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
              }
            }
          ]
        }
      ]
    },
    "band": {
      "title": "¿Egresaste de la UNDC?",
      "paragraphs": [
        "Mantén tus datos al día para recibir ofertas laborales, invitaciones a talleres y encuentros de graduados."
      ],
      "chips": [
        "Egresados",
        "Bachilleres",
        "Titulados",
        "Empleadores"
      ],
      "ctas": [
        {
          "label": "Llenar encuesta de egresados",
          "href": "https://forms.gle/Rt5EfDKF49QNsvgHA"
        }
      ]
    },
    "entries": {
      "eyebrow": "Novedades",
      "title": "Entradas y comunicados",
      "lead": null,
      "items": [
        {
          "tag": "Evento",
          "date": "3–7 jun 2025",
          "title": "Taller de Metodología de la Investigación",
          "text": "Taller virtual y gratuito para egresados, de 6:00 a 8:30 p. m., para fortalecer sus proyectos de investigación."
        },
        {
          "tag": "Encuesta",
          "date": "Permanente",
          "title": "Encuesta de actualización de datos de egresados",
          "text": "Registra tu situación laboral y tus datos de contacto para que podamos acompañarte.",
          "href": "https://forms.gle/Rt5EfDKF49QNsvgHA",
          "linkLabel": "Llenar encuesta"
        },
        {
          "tag": "Encuesta",
          "date": "Permanente",
          "title": "Encuesta para empleadores",
          "text": "Las empresas que contratan a nuestros egresados nos ayudan a mejorar la formación."
        }
      ]
    },
    "documents": {
      "title": "Documentos",
      "items": [
        {
          "name": "Reglamento de seguimiento al graduado",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Reporte anual de egresados, bachilleres y titulados",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Encuesta para empleadores",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        }
      ]
    },
    "help": {
      "title": "¿Tienes dudas?",
      "text": "Escríbenos y el equipo de Seguimiento al Graduado te responderá en el horario de atención.",
      "contact": "seguimientoalgraduado@undc.edu.pe · WhatsApp 983 756 469",
      "contactIcon": [
        {
          "t": "path",
          "a": {
            "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          }
        }
      ],
      "cta": {
        "label": "Escríbenos",
        "href": "#contacto"
      }
    }
  },
  {
    "slug": "asistencia-social",
    "name": "Asistencia Social",
    "summary": "Programa de Apoyo Social, becas y atención a becarios PRONABEC.",
    "theme": {
      "brand": "#38B6FF",
      "accent": "#0076BB",
      "tint": "#EBF8FF",
      "dots": "k",
      "ink": "#222222"
    },
    "cardImage": {
      "src": "/images/servicios/asistencia-social-logo-blanco.png",
      "width": 2036,
      "height": 524
    },
    "heroImage": {
      "src": "/images/servicios/asistencia-social-logo-blanco.png",
      "width": 2036,
      "height": 524
    },
    "heroAlt": "Servicio de Asistencia Social – UNDC",
    "eyebrow": "Servicio de la DBU",
    "title": "Apoyo para que nada te detenga",
    "intro": "Promovemos el bienestar de los estudiantes con acciones de apoyo social, económico y de orientación. Gestionamos el Programa de Apoyo Social, las becas de la DBU y la atención a becarios PRONABEC.",
    "primaryCta": {
      "label": "Ver convocatorias",
      "href": "#entradas"
    },
    "secondaryCta": {
      "label": "Becas y beneficios",
      "href": "#ofrecemos"
    },
    "info": [
      {
        "label": "Horario",
        "value": "Lunes a viernes, 8:00 a. m. – 5:00 p. m.",
        "icon": [
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "12",
              "r": "9"
            }
          },
          {
            "t": "path",
            "a": {
              "d": "M12 7v5l3 2"
            }
          }
        ]
      },
      {
        "label": "Dónde",
        "value": "Dirección de Bienestar Universitario",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
            }
          },
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "10",
              "r": "2.5"
            }
          }
        ]
      },
      {
        "label": "Contacto",
        "value": "bienestaruniversitario@undc.edu.pe",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            }
          }
        ]
      }
    ],
    "subsections": [
      {
        "label": "Programa de Apoyo Social",
        "route": "/asistencia-social/programa-de-apoyo-social"
      },
      {
        "label": "Becas y beneficios",
        "route": "/asistencia-social/becas-y-beneficios"
      },
      {
        "label": "Becarios PRONABEC",
        "route": "/asistencia-social/pronabec"
      }
    ],
    "offer": {
      "eyebrow": "Qué ofrecemos",
      "title": "Servicios para ti",
      "lead": null,
      "items": [
        {
          "title": "Programa de Apoyo Social",
          "text": "Ayuda económica anual para estudiantes de pregrado de escasos recursos.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"
              }
            }
          ]
        },
        {
          "title": "Becas del comedor",
          "text": "Alimentación gratuita por semestre para estudiantes que la necesiten.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 0-3 2.5-3 6s1 4 3 4v8"
              }
            }
          ]
        },
        {
          "title": "Atención a becarios PRONABEC",
          "text": "Una asesora explica beneficios, derechos y trámites de los becarios.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "9",
                "cy": "8",
                "r": "3.5"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"
              }
            }
          ]
        },
        {
          "title": "Ficha socioeconómica",
          "text": "La completas al postular a las becas y beneficios de la DBU.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "title": "Orientación social",
          "text": "Te escuchamos y te derivamos al servicio que necesitas.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"
              }
            }
          ]
        },
        {
          "title": "Servicio social universitario",
          "text": "Acciones de apoyo a la comunidad junto a estudiantes y docentes.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "12",
                "cy": "12",
                "r": "9"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
              }
            }
          ]
        }
      ]
    },
    "band": {
      "title": "Programa de Apoyo Social UNDC",
      "paragraphs": [
        "Dirigido a estudiantes de pregrado desde el cuarto año, de escasos recursos. Se postula con CV documentado mediante formulario."
      ],
      "chips": [
        "Pregrado",
        "Desde 4.º año",
        "CV documentado"
      ],
      "ctas": [
        {
          "label": "Leer lineamientos",
          "href": "#entradas"
        }
      ]
    },
    "entries": {
      "eyebrow": "Novedades",
      "title": "Entradas y comunicados",
      "lead": null,
      "items": [
        {
          "tag": "Convocatoria",
          "date": "14–20 may 2026",
          "title": "Programa de Apoyo Social UNDC 2026-I",
          "text": "Postulación con CV documentado a través del formulario en línea. Revisa los lineamientos antes de postular."
        },
        {
          "tag": "Comunicado",
          "date": "2026",
          "title": "Visitas del PRONABEC",
          "text": "Una asesora de becarios atiende de forma personalizada a los becarios universitarios de la UNDC."
        },
        {
          "tag": "Convocatoria",
          "date": "20–25 mar 2026",
          "title": "Becas para el Comedor Universitario 2026-I",
          "text": "Inscripción hasta las 8:00 p. m. del último día; solo se evalúan postulaciones con documentación completa."
        }
      ]
    },
    "documents": {
      "title": "Documentos",
      "items": [
        {
          "name": "Lineamientos del Programa de Apoyo Social 2026-I",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Ficha socioeconómica",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Cronograma de becas y beneficios",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        }
      ]
    },
    "help": {
      "title": "¿Tienes dudas?",
      "text": "Escríbenos y el equipo de Asistencia Social te responderá en el horario de atención.",
      "contact": "bienestaruniversitario@undc.edu.pe",
      "contactIcon": [
        {
          "t": "path",
          "a": {
            "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          }
        }
      ],
      "cta": {
        "label": "Escríbenos",
        "href": "#contacto"
      }
    }
  },
  {
    "slug": "servicios-medicos",
    "name": "Servicios Médicos",
    "summary": "Tópico, primeros auxilios, consulta y campañas de salud.",
    "theme": {
      "brand": "#4955C7",
      "accent": "#4955C7",
      "tint": "#EDEEF9",
      "dots": "w",
      "ink": "#ffffff"
    },
    "cardImage": {
      "src": "/images/servicios/servicios-medicos-logo-blanco.png",
      "width": 1904,
      "height": 524
    },
    "heroImage": {
      "src": "/images/servicios/servicios-medicos-logo-blanco.png",
      "width": 1904,
      "height": 524
    },
    "heroAlt": "Servicios Médicos – UNDC",
    "eyebrow": "Servicio de la DBU",
    "title": "Cuidamos tu salud en el campus",
    "intro": "El tópico atiende emergencias y primeros auxilios, realiza consultas ambulatorias, evalúa a los ingresantes y organiza campañas de salud para toda la comunidad universitaria.",
    "primaryCta": {
      "label": "Agendar consulta virtual",
      "href": "#entradas"
    },
    "secondaryCta": {
      "label": "Ver campañas",
      "href": "#ofrecemos"
    },
    "info": [
      {
        "label": "Horario",
        "value": "Lun–vie 8:00 a. m.–1:00 p. m. y 2:00–10:00 p. m. · Sáb 8:00 a. m.–5:00 p. m.",
        "icon": [
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "12",
              "r": "9"
            }
          },
          {
            "t": "path",
            "a": {
              "d": "M12 7v5l3 2"
            }
          }
        ]
      },
      {
        "label": "Dónde",
        "value": "Campus San Luis y Casa de la Cultura (Av. Mariscal Benavides 1370, San Vicente)",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
            }
          },
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "10",
              "r": "2.5"
            }
          }
        ]
      },
      {
        "label": "Contacto",
        "value": "967 836 050 · 966 451 653",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            }
          }
        ]
      }
    ],
    "subsections": [
      {
        "label": "Campañas de salud",
        "route": "/servicios-medicos/campanas"
      },
      {
        "label": "Consulta virtual",
        "route": "/servicios-medicos/consulta-virtual"
      },
      {
        "label": "Planes de trabajo",
        "route": "/servicios-medicos/planes-de-trabajo"
      }
    ],
    "offer": {
      "eyebrow": "Qué ofrecemos",
      "title": "Servicios para ti",
      "lead": null,
      "items": [
        {
          "title": "Emergencias y primeros auxilios",
          "text": "Atención inmediata en el tópico y derivación al hospital si hay complicaciones.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 3 5 6v6c0 4.4 3 7.5 7 9 4-1.5 7-4.6 7-9V6z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M12 9v6M9 12h6"
              }
            }
          ]
        },
        {
          "title": "Consulta ambulatoria",
          "text": "Atención médica y apoyo en procedimientos para la comunidad universitaria.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"
              }
            }
          ]
        },
        {
          "title": "Examen médico a ingresantes",
          "text": "Evaluación de salud programada por carrera al iniciar tus estudios.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "title": "Campañas de salud",
          "text": "Vacunación, odontología, descarte de VIH y sífilis, hemoglobina y nutrición.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "9",
                "cy": "8",
                "r": "3.5"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"
              }
            }
          ]
        },
        {
          "title": "Visitas de enfermería",
          "text": "Visitas domiciliarias u hospitalarias cuando un estudiante lo necesita.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
              }
            },
            {
              "t": "circle",
              "a": {
                "cx": "12",
                "cy": "10",
                "r": "2.5"
              }
            }
          ]
        },
        {
          "title": "Consulta virtual",
          "text": "Habla con un médico previa cita por teléfono.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"
              }
            }
          ]
        }
      ]
    },
    "band": {
      "title": "Consulta virtual con médico",
      "paragraphs": [
        "Agenda tu cita llamando o escribiendo a los números del tópico. Para una emergencia en el campus, acércate directamente al tópico."
      ],
      "chips": [
        "967 836 050",
        "966 451 653"
      ],
      "ctas": [
        {
          "label": "Agendar por WhatsApp",
          "href": "#entradas"
        }
      ]
    },
    "entries": {
      "eyebrow": "Novedades",
      "title": "Entradas y comunicados",
      "lead": null,
      "items": [
        {
          "tag": "Evento",
          "date": "15–22 jul 2025",
          "title": "Evaluaciones médicas para estudiantes",
          "text": "Atención programada por carrera en el tópico del Pabellón de Usos Múltiples, San Luis."
        },
        {
          "tag": "Evento",
          "date": "17 jul 2025",
          "title": "Capacitación en primeros auxilios",
          "text": "Para estudiantes de las cinco escuelas, en el Auditorio del Edificio de Usos Múltiples."
        },
        {
          "tag": "Campaña",
          "date": "17 y 19 jun 2025",
          "title": "Campaña de salud integral",
          "text": "Odontología, pruebas de VIH y sífilis, hemoglobina y nutrición, gratis en la Casa de la Cultura."
        }
      ]
    },
    "documents": {
      "title": "Documentos",
      "items": [
        {
          "name": "Plan de trabajo 2025",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Plan de trabajo 2024",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Planes de trabajo 2018–2023",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        }
      ]
    },
    "help": {
      "title": "¿Tienes dudas?",
      "text": "Escríbenos y el equipo de Servicios Médicos te responderá en el horario de atención.",
      "contact": "967 836 050 · 966 451 653",
      "contactIcon": [
        {
          "t": "path",
          "a": {
            "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          }
        }
      ],
      "cta": {
        "label": "Escríbenos",
        "href": "#contacto"
      }
    }
  },
  {
    "slug": "psicopedagogia",
    "name": "Servicios Psicopedagógicos",
    "summary": "Consejería, evaluación psicológica y talleres de prevención.",
    "theme": {
      "brand": "#8A3FF0",
      "accent": "#8A3FF0",
      "tint": "#F3ECFE",
      "dots": "w",
      "ink": "#ffffff"
    },
    "cardImage": {
      "src": "/images/servicios/psicopedagogia-logo-blanco.png",
      "width": 2145,
      "height": 524
    },
    "heroImage": {
      "src": "/images/servicios/psicopedagogia-logo-blanco.png",
      "width": 2145,
      "height": 524
    },
    "heroAlt": "Servicios Psicopedagógicos – UNDC",
    "eyebrow": "Servicio de la DBU",
    "title": "Un espacio para hablar y sentirte mejor",
    "intro": "Te orientamos ante dificultades personales, familiares, psicológicas o académicas que afecten tus estudios. También evaluamos a ingresantes, atendemos casos derivados por tutores y organizamos talleres de prevención.",
    "primaryCta": {
      "label": "Solicitar una consejería",
      "href": "#entradas"
    },
    "secondaryCta": {
      "label": "Ver talleres",
      "href": "#ofrecemos"
    },
    "info": [
      {
        "label": "Horario",
        "value": "Lunes a viernes, 8:00 a. m. – 1:00 p. m. y 2:00 – 10:00 p. m.",
        "icon": [
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "12",
              "r": "9"
            }
          },
          {
            "t": "path",
            "a": {
              "d": "M12 7v5l3 2"
            }
          }
        ]
      },
      {
        "label": "Dónde",
        "value": "Sede académica, Casa de la Cultura",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
            }
          },
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "10",
              "r": "2.5"
            }
          }
        ]
      },
      {
        "label": "Contacto",
        "value": "bienestaruniversitario@undc.edu.pe",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            }
          }
        ]
      }
    ],
    "subsections": [
      {
        "label": "Consejería",
        "route": "/psicopedagogia/consejeria"
      },
      {
        "label": "Talleres y campañas",
        "route": "/psicopedagogia/talleres"
      },
      {
        "label": "Planes de trabajo",
        "route": "/psicopedagogia/planes-de-trabajo"
      }
    ],
    "offer": {
      "eyebrow": "Qué ofrecemos",
      "title": "Servicios para ti",
      "lead": null,
      "items": [
        {
          "title": "Consejería psicopedagógica",
          "text": "Orientación ante problemas personales, familiares o académicos.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"
              }
            }
          ]
        },
        {
          "title": "Evaluación a ingresantes",
          "text": "Una ficha de atención para conocer tu historia y acompañarte.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "title": "Casos derivados",
          "text": "Atendemos a estudiantes derivados por tutores o docentes.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "9",
                "cy": "8",
                "r": "3.5"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"
              }
            }
          ]
        },
        {
          "title": "Prevención de la violencia",
          "text": "Charlas sobre violencia familiar y sexual para la comunidad.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 3 5 6v6c0 4.4 3 7.5 7 9 4-1.5 7-4.6 7-9V6z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M12 9v6M9 12h6"
              }
            }
          ]
        },
        {
          "title": "Tamizajes",
          "text": "Detección de riesgos de drogas, violencia y depresión en campañas.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"
              }
            }
          ]
        },
        {
          "title": "Emprendimiento",
          "text": "Promovemos tu formación profesional y tus ideas de emprendimiento.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"
              }
            }
          ]
        }
      ]
    },
    "band": {
      "title": "Si necesitas ayuda urgente",
      "paragraphs": [
        "Fuera del horario de atención puedes llamar gratis a la Línea 113, opción 5, de salud mental del Ministerio de Salud, las 24 horas."
      ],
      "chips": [
        "Línea 113 · opción 5",
        "Gratuita",
        "24 horas"
      ],
      "ctas": [
        {
          "label": "Escribir a consejería",
          "href": "#entradas"
        }
      ]
    },
    "entries": {
      "eyebrow": "Novedades",
      "title": "Entradas y comunicados",
      "lead": null,
      "items": [
        {
          "tag": "Evento",
          "date": "21 jul 2025",
          "title": "Charla sobre Necesidades Educativas Especiales",
          "text": "Sensibilización sobre inclusión, abierta a toda la comunidad universitaria."
        },
        {
          "tag": "Campaña",
          "date": "30 may 2025",
          "title": "Campaña preventiva «Conoce + Cuídate»",
          "text": "Consejería en nutrición, psicología y salud, con talleres de salud mental y física."
        },
        {
          "tag": "Comunicado",
          "date": "Permanente",
          "title": "Atención priorizada",
          "text": "Damos prioridad a quienes atraviesan dificultades personales o familiares que afectan sus estudios."
        }
      ]
    },
    "documents": {
      "title": "Documentos",
      "items": [
        {
          "name": "Plan de trabajo 2025",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Plan de trabajo 2024",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Planes de trabajo 2018–2023",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        }
      ]
    },
    "help": {
      "title": "¿Tienes dudas?",
      "text": "Escríbenos y el equipo de Servicios Psicopedagógicos te responderá en el horario de atención.",
      "contact": "bienestaruniversitario@undc.edu.pe",
      "contactIcon": [
        {
          "t": "path",
          "a": {
            "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          }
        }
      ],
      "cta": {
        "label": "Escríbenos",
        "href": "#contacto"
      }
    }
  },
  {
    "slug": "comedor-universitario",
    "name": "Comedor Universitario",
    "summary": "Menú balanceado por nutricionista y becas de alimentación.",
    "theme": {
      "brand": "linear-gradient(90deg, #FF7057, #FF8F4E)",
      "accent": "#C2410C",
      "tint": "#FFF1EE",
      "dots": "k",
      "ink": "#222222"
    },
    "cardImage": {
      "src": "/images/servicios/comedor-universitario-logo-blanco.png",
      "width": 2150,
      "height": 524
    },
    "heroImage": {
      "src": "/images/servicios/comedor-universitario-logo-blanco.png",
      "width": 2150,
      "height": 524
    },
    "heroAlt": "Servicio de Comedor Universitario – UNDC",
    "eyebrow": "Servicio de la DBU",
    "title": "Comer bien también es estudiar bien",
    "intro": "Un nutricionista diseña cada semana un menú balanceado según las necesidades de energía de los estudiantes, con sus calorías, carbohidratos, proteínas y grasas. Cada semestre convocamos becas de alimentación.",
    "primaryCta": {
      "label": "Postular a la beca",
      "href": "#entradas"
    },
    "secondaryCta": {
      "label": "Ver menú de la semana",
      "href": "#ofrecemos"
    },
    "info": [
      {
        "label": "Horario",
        "value": "Atención: lunes a viernes, 7:30 a. m. – 3:30 p. m.",
        "icon": [
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "12",
              "r": "9"
            }
          },
          {
            "t": "path",
            "a": {
              "d": "M12 7v5l3 2"
            }
          }
        ]
      },
      {
        "label": "Dónde",
        "value": "Comedor Universitario",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
            }
          },
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "10",
              "r": "2.5"
            }
          }
        ]
      },
      {
        "label": "Contacto",
        "value": "WhatsApp 914 315 186 · 967 279 268",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            }
          }
        ]
      }
    ],
    "subsections": [
      {
        "label": "Menú semanal",
        "route": "/comedor-universitario/menu"
      },
      {
        "label": "Becas del comedor",
        "route": "/comedor-universitario/becas"
      },
      {
        "label": "Nutrición",
        "route": "/comedor-universitario/nutricion"
      }
    ],
    "offer": {
      "eyebrow": "Qué ofrecemos",
      "title": "Servicios para ti",
      "lead": null,
      "items": [
        {
          "title": "Menú semanal balanceado",
          "text": "Diseñado por un nutricionista, con el aporte de cada plato.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 0-3 2.5-3 6s1 4 3 4v8"
              }
            }
          ]
        },
        {
          "title": "Becas de alimentación",
          "text": "Convocatoria cada semestre para estudiantes de todas las carreras.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"
              }
            }
          ]
        },
        {
          "title": "Campañas nutricionales",
          "text": "Orientación y evaluación nutricional gratuita en distintas sedes.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "9",
                "cy": "8",
                "r": "3.5"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"
              }
            }
          ]
        }
      ]
    },
    "band": {
      "title": "Becas para el Comedor Universitario",
      "paragraphs": [
        "Llena el formulario en línea y adjunta los documentos que pide. Solo se evalúan postulaciones con la documentación completa."
      ],
      "chips": [
        "Todas las carreras",
        "Por semestre",
        "Documentación completa"
      ],
      "ctas": [
        {
          "label": "Ir al formulario",
          "href": "#entradas"
        }
      ]
    },
    "entries": {
      "eyebrow": "Novedades",
      "title": "Entradas y comunicados",
      "lead": null,
      "items": [
        {
          "tag": "Convocatoria",
          "date": "20–25 mar 2026",
          "title": "Becas para el Comedor Universitario 2026-I",
          "text": "Inscripción hasta las 8:00 p. m. del último día, mediante formulario en línea."
        },
        {
          "tag": "Campaña",
          "date": "9–11 jul 2025",
          "title": "Campaña nutricional",
          "text": "Orientación sobre alimentación saludable y evaluación nutricional gratuita."
        },
        {
          "tag": "Evento",
          "date": "4 jul 2025",
          "title": "Teatro en el comedor",
          "text": "El Taller de Artes Escénicas presentó «Una historia como la del Titanic»."
        }
      ]
    },
    "documents": {
      "title": "Documentos",
      "items": [
        {
          "name": "Bases de la beca del comedor 2026-I",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Menú semanal (publicado por nutrición)",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Relación de becarios 2026-I",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        }
      ]
    },
    "help": {
      "title": "¿Tienes dudas?",
      "text": "Escríbenos y el equipo de Comedor Universitario te responderá en el horario de atención.",
      "contact": "WhatsApp 914 315 186 · 967 279 268",
      "contactIcon": [
        {
          "t": "path",
          "a": {
            "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          }
        }
      ],
      "cta": {
        "label": "Escríbenos",
        "href": "#contacto"
      }
    },
    "meals": {
      "title": "Horarios de comida",
      "items": [
        {
          "label": "Desayuno",
          "time": "7:00 – 9:00 a. m."
        },
        {
          "label": "Almuerzo",
          "time": "12:00 – 2:00 p. m."
        },
        {
          "label": "Cena",
          "time": "5:30 – 7:30 p. m."
        }
      ]
    },
    "photo": {
      "src": "/images/servicios/comedor-universitario-foto.jpg",
      "width": 1600,
      "height": 954,
      "alt": "Estudiantes almorzando en el comedor de la UNDC, bajo toldos verdes con el nombre de la universidad"
    }
  },
  {
    "slug": "deportes",
    "name": "Servicios Deportivos",
    "summary": "Talleres deportivos gratuitos, ligas y competencias.",
    "theme": {
      "brand": "#64BB03",
      "accent": "#447F02",
      "tint": "#F0F8E6",
      "dots": "k",
      "ink": "#222222"
    },
    "cardImage": {
      "src": "/images/servicios/deportes-logo-blanco.png",
      "width": 2140,
      "height": 524
    },
    "heroImage": {
      "src": "/images/servicios/deportes-logo-blanco.png",
      "width": 2140,
      "height": 524
    },
    "heroAlt": "Servicios Deportivos – UNDC",
    "eyebrow": "Servicio de la DBU",
    "title": "Muévete, compite y representa a la UNDC",
    "intro": "Talleres deportivos gratuitos para estudiantes, docentes, administrativos y personal de servicio, además de competencias internas, ligas y actividades con la federación deportiva universitaria y el IPD.",
    "primaryCta": {
      "label": "Inscribirme en un taller",
      "href": "#entradas"
    },
    "secondaryCta": {
      "label": "Ver calendario",
      "href": "#ofrecemos"
    },
    "info": [
      {
        "label": "Horario",
        "value": "Lunes a viernes, 8:00 a. m. – 5:00 p. m.",
        "icon": [
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "12",
              "r": "9"
            }
          },
          {
            "t": "path",
            "a": {
              "d": "M12 7v5l3 2"
            }
          }
        ]
      },
      {
        "label": "Dónde",
        "value": "Campus San Luis",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
            }
          },
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "10",
              "r": "2.5"
            }
          }
        ]
      },
      {
        "label": "Contacto",
        "value": "deportes@undc.edu.pe",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            }
          }
        ]
      }
    ],
    "subsections": [
      {
        "label": "Talleres deportivos",
        "route": "/deportes/talleres"
      },
      {
        "label": "Competencias",
        "route": "/deportes/competencias"
      },
      {
        "label": "Calendario",
        "route": "/deportes/calendario"
      }
    ],
    "offer": {
      "eyebrow": "Qué ofrecemos",
      "title": "Servicios para ti",
      "lead": null,
      "items": [
        {
          "title": "Talleres deportivos",
          "text": "Ocho disciplinas gratuitas cada semestre.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"
              }
            }
          ]
        },
        {
          "title": "Competencias internas",
          "text": "Ligas y torneos entre escuelas y con toda la comunidad.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "9",
                "cy": "8",
                "r": "3.5"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"
              }
            }
          ]
        },
        {
          "title": "Federación universitaria",
          "text": "Participación en actividades de la federación deportiva y del IPD.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "12",
                "cy": "12",
                "r": "9"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
              }
            }
          ]
        }
      ]
    },
    "band": {
      "title": "Talleres Deportivos 2026-I",
      "paragraphs": [
        "Inscripción abierta y gratuita. Elige tu disciplina y súmate a los entrenamientos."
      ],
      "chips": [
        "962 763 824",
        "993 791 975",
        "926 086 746",
        "982 034 023"
      ],
      "ctas": [
        {
          "label": "Inscribirme",
          "href": "#entradas"
        }
      ]
    },
    "entries": {
      "eyebrow": "Novedades",
      "title": "Entradas y comunicados",
      "lead": null,
      "items": [
        {
          "tag": "Convocatoria",
          "date": "2026-I",
          "title": "Talleres Deportivos 2026-I",
          "text": "Inscripción abierta para vóley, futsal, fútbol, básquetbol, ajedrez, tenis de mesa, frontón y balonmano."
        },
        {
          "tag": "Comunicado",
          "date": "Mensual",
          "title": "Actividades deportivas del mes",
          "text": "Revisa la programación mensual de entrenamientos y competencias."
        },
        {
          "tag": "Evento",
          "date": "[FECHA]",
          "title": "Torneo interno de ajedrez",
          "text": "[Descripción del torneo, sede y forma de inscripción]."
        }
      ]
    },
    "documents": {
      "title": "Documentos",
      "items": [
        {
          "name": "Plan de trabajo anual del Taller de Deporte",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Calendario deportivo 2026-I",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Bases de competencias internas",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        }
      ]
    },
    "help": {
      "title": "¿Tienes dudas?",
      "text": "Escríbenos y el equipo de Servicios Deportivos te responderá en el horario de atención.",
      "contact": "deportes@undc.edu.pe",
      "contactIcon": [
        {
          "t": "path",
          "a": {
            "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          }
        }
      ],
      "cta": {
        "label": "Escríbenos",
        "href": "#contacto"
      }
    },
    "disciplines": {
      "title": "Disciplinas 2026-I",
      "items": [
        "Vóley",
        "Futsal",
        "Fútbol",
        "Básquetbol",
        "Ajedrez",
        "Tenis de mesa",
        "Frontón",
        "Balonmano"
      ]
    }
  },
  {
    "slug": "biblioteca",
    "name": "Biblioteca Central",
    "summary": "Préstamos, sala de cómputo y biblioteca virtual.",
    "theme": {
      "brand": "#9B1B54",
      "accent": "#9B1B54",
      "tint": "#F5E8EE",
      "dots": "w",
      "ink": "#ffffff"
    },
    "cardImage": {
      "src": "/images/servicios/biblioteca-logo-blanco.png",
      "width": 2108,
      "height": 525
    },
    "heroImage": {
      "src": "/images/servicios/biblioteca-logo-blanco.png",
      "width": 2108,
      "height": 525
    },
    "heroAlt": "Biblioteca Central UNDC – UNDC",
    "eyebrow": "Servicio de la DBU",
    "title": "Todo lo que necesitas para investigar",
    "intro": "Gestionamos el préstamo de libros con el sistema PMB, una sala de cómputo para tus trabajos, reprografía y una biblioteca virtual con libros, audiolibros, revistas y artículos científicos.",
    "primaryCta": {
      "label": "Entrar a la biblioteca virtual",
      "href": "#entradas"
    },
    "secondaryCta": {
      "label": "Buscar en el catálogo",
      "href": "#ofrecemos"
    },
    "info": [
      {
        "label": "Horario",
        "value": "Lun–vie 8:00 a. m.–1:00 p. m. y 2:00–10:00 p. m. · Sáb 8:00 a. m.–1:00 p. m. y 2:00–5:00 p. m.",
        "icon": [
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "12",
              "r": "9"
            }
          },
          {
            "t": "path",
            "a": {
              "d": "M12 7v5l3 2"
            }
          }
        ]
      },
      {
        "label": "Dónde",
        "value": "Biblioteca Central UNDC",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
            }
          },
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "10",
              "r": "2.5"
            }
          }
        ]
      },
      {
        "label": "Contacto",
        "value": "bienestaruniversitario@undc.edu.pe",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            }
          }
        ]
      }
    ],
    "subsections": [
      {
        "label": "Catálogo",
        "route": "/biblioteca/catalogo"
      },
      {
        "label": "Biblioteca virtual",
        "route": "/biblioteca/biblioteca-virtual"
      },
      {
        "label": "Constancia de no adeudo",
        "route": "/biblioteca/constancia"
      }
    ],
    "offer": {
      "eyebrow": "Qué ofrecemos",
      "title": "Servicios para ti",
      "lead": null,
      "items": [
        {
          "title": "Préstamo de libros",
          "text": "Busca y reserva material en el catálogo del sistema PMB.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M4 19V5M8 7h7"
              }
            }
          ]
        },
        {
          "title": "Sala de cómputo",
          "text": "Equipos para tus consultas y trabajos de la carrera.",
          "icon": [
            {
              "t": "rect",
              "a": {
                "x": "3",
                "y": "4",
                "width": "18",
                "height": "12",
                "rx": "2"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M8 20h8M12 16v4"
              }
            }
          ]
        },
        {
          "title": "Reprografía",
          "text": "Servicio de copias para la comunidad universitaria.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "title": "Biblioteca virtual",
          "text": "Libros, audiolibros, PDF, revistas y artículos científicos.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "12",
                "cy": "12",
                "r": "9"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
              }
            }
          ]
        },
        {
          "title": "Constancia de no adeudo",
          "text": "Certifica que no tienes materiales pendientes de devolver.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M20 6 9 17l-5-5"
              }
            }
          ]
        },
        {
          "title": "Capacitaciones",
          "text": "Sesiones para aprender a usar los recursos digitales.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "9",
                "cy": "8",
                "r": "3.5"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"
              }
            }
          ]
        }
      ]
    },
    "band": {
      "title": "Biblioteca virtual",
      "paragraphs": [
        "Accede desde cualquier lugar a libros, audiolibros, revistas, folletos y artículos científicos con tu cuenta de la UNDC."
      ],
      "chips": [
        "Libros",
        "Audiolibros",
        "Revistas",
        "Artículos científicos"
      ],
      "ctas": [
        {
          "label": "Entrar ahora",
          "href": "#entradas"
        }
      ]
    },
    "entries": {
      "eyebrow": "Novedades",
      "title": "Entradas y comunicados",
      "lead": null,
      "items": [
        {
          "tag": "Evento",
          "date": "1–4 jul 2025",
          "title": "Capacitación en bibliotecas virtuales",
          "text": "Cuatro sesiones por Google Meet, de 3:00 a 4:00 p. m., sobre los recursos digitales de la UNDC."
        },
        {
          "tag": "Comunicado",
          "date": "Permanente",
          "title": "Constancia de no adeudo",
          "text": "Solicítala en la biblioteca antes de tus trámites de egreso o de grado."
        },
        {
          "tag": "Comunicado",
          "date": "[FECHA]",
          "title": "Nuevas adquisiciones",
          "text": "[Lista de libros incorporados al catálogo]."
        }
      ]
    },
    "documents": {
      "title": "Documentos",
      "items": [
        {
          "name": "Reglamento de biblioteca",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Guía de uso del catálogo PMB",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Guía de la biblioteca virtual",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        }
      ]
    },
    "help": {
      "title": "¿Tienes dudas?",
      "text": "Escríbenos y el equipo de Biblioteca Central te responderá en el horario de atención.",
      "contact": "bienestaruniversitario@undc.edu.pe",
      "contactIcon": [
        {
          "t": "path",
          "a": {
            "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          }
        }
      ],
      "cta": {
        "label": "Escríbenos",
        "href": "#contacto"
      }
    }
  },
  {
    "slug": "cultura",
    "name": "Servicios Culturales",
    "summary": "Talleres de danza, teatro, música y banda.",
    "theme": {
      "brand": "#FAB900",
      "accent": "#916B00",
      "tint": "#FEF8E6",
      "dots": "k",
      "ink": "#222222"
    },
    "cardImage": {
      "src": "/images/servicios/cultura-logo-blanco.png",
      "width": 2009,
      "height": 524
    },
    "heroImage": {
      "src": "/images/servicios/cultura-logo-blanco.png",
      "width": 2009,
      "height": 524
    },
    "heroAlt": "Servicios Culturales – UNDC",
    "eyebrow": "Servicio de la DBU",
    "title": "Tu talento también tiene escenario",
    "intro": "Talleres gratuitos de danza, teatro, música y banda para la formación integral de los estudiantes, el desarrollo de la creatividad y el aprecio por nuestra identidad cultural.",
    "primaryCta": {
      "label": "Inscribirme en un taller",
      "href": "#entradas"
    },
    "secondaryCta": {
      "label": "Ver presentaciones",
      "href": "#ofrecemos"
    },
    "info": [
      {
        "label": "Horario",
        "value": "Lunes a viernes, 8:00 a. m. – 5:00 p. m.",
        "icon": [
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "12",
              "r": "9"
            }
          },
          {
            "t": "path",
            "a": {
              "d": "M12 7v5l3 2"
            }
          }
        ]
      },
      {
        "label": "Dónde",
        "value": "Casa de la Cultura",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
            }
          },
          {
            "t": "circle",
            "a": {
              "cx": "12",
              "cy": "10",
              "r": "2.5"
            }
          }
        ]
      },
      {
        "label": "Contacto",
        "value": "942 442 841 · 902 240 168 · 906 612 859",
        "icon": [
          {
            "t": "path",
            "a": {
              "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
            }
          }
        ]
      }
    ],
    "subsections": [
      {
        "label": "Taller de danza",
        "route": "/cultura/taller-de-danza"
      },
      {
        "label": "Taller de teatro",
        "route": "/cultura/taller-de-teatro"
      },
      {
        "label": "Taller de música",
        "route": "/cultura/taller-de-musica"
      },
      {
        "label": "Banda",
        "route": "/cultura/banda"
      }
    ],
    "offer": {
      "eyebrow": "Qué ofrecemos",
      "title": "Servicios para ti",
      "lead": null,
      "items": [
        {
          "title": "Taller de danza",
          "text": "Danzas folclóricas, también para el personal administrativo.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"
              }
            }
          ]
        },
        {
          "title": "Taller de teatro",
          "text": "Artes escénicas con presentaciones para toda la universidad.",
          "icon": [
            {
              "t": "circle",
              "a": {
                "cx": "9",
                "cy": "8",
                "r": "3.5"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"
              }
            }
          ]
        },
        {
          "title": "Taller de música",
          "text": "Práctica musical para desarrollar tu creatividad.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M9 18V5l11-2v13"
              }
            },
            {
              "t": "circle",
              "a": {
                "cx": "6",
                "cy": "18",
                "r": "3"
              }
            },
            {
              "t": "circle",
              "a": {
                "cx": "17",
                "cy": "16",
                "r": "3"
              }
            }
          ]
        },
        {
          "title": "Banda",
          "text": "Súmate a la banda de la universidad.",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M9 18V5l11-2v13"
              }
            },
            {
              "t": "circle",
              "a": {
                "cx": "6",
                "cy": "18",
                "r": "3"
              }
            },
            {
              "t": "circle",
              "a": {
                "cx": "17",
                "cy": "16",
                "r": "3"
              }
            }
          ]
        }
      ]
    },
    "band": {
      "title": "Talleres Culturales 2026-I",
      "paragraphs": [
        "Inscripción abierta para teatro, banda, danzas y música. Consulta horarios con los docentes de cada taller."
      ],
      "chips": [
        "Teatro",
        "Banda",
        "Danzas",
        "Música"
      ],
      "ctas": [
        {
          "label": "Inscribirme",
          "href": "#entradas"
        }
      ]
    },
    "entries": {
      "eyebrow": "Novedades",
      "title": "Entradas y comunicados",
      "lead": null,
      "items": [
        {
          "tag": "Convocatoria",
          "date": "2026-I",
          "title": "Talleres Culturales 2026-I",
          "text": "Inscripción abierta para teatro, banda, danzas y música."
        },
        {
          "tag": "Evento",
          "date": "4 jul 2025",
          "title": "«Una historia como la del Titanic»",
          "text": "Obra del Taller de Artes Escénicas presentada en el Comedor Universitario."
        },
        {
          "tag": "Taller",
          "date": "Mar, mié y jue",
          "title": "Danzas folclóricas para administrativos",
          "text": "Actividad gratuita de ejercicio y cultura, por las tardes."
        }
      ]
    },
    "documents": {
      "title": "Documentos",
      "items": [
        {
          "name": "Plan de trabajo 2020",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Plan de trabajo 2019",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        },
        {
          "name": "Actividades 2017–2019",
          "icon": [
            {
              "t": "path",
              "a": {
                "d": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
              }
            },
            {
              "t": "path",
              "a": {
                "d": "M14 3v5h5M9 13h6M9 17h6"
              }
            }
          ]
        }
      ]
    },
    "help": {
      "title": "¿Tienes dudas?",
      "text": "Escríbenos y el equipo de Servicios Culturales te responderá en el horario de atención.",
      "contact": "942 442 841 · 902 240 168 · 906 612 859",
      "contactIcon": [
        {
          "t": "path",
          "a": {
            "d": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          }
        }
      ],
      "cta": {
        "label": "Escríbenos",
        "href": "#contacto"
      }
    }
  }
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
