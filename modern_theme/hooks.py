app_name = "modern_theme"
app_title = "Modern Theme"
app_publisher = "Mohammed Hussain"
app_description = "themes for ERPNext"
app_email = "sayhitohussain@gmail.com"
app_license = "mit"

# Always load the CSS + JS; CSS is scoped to body.atlass-ui so it won't apply unless enabled.
app_include_css = [
    "/assets/modern_theme/css/atlass_ui.css"
]

app_include_js = [
    "/assets/modern_theme/js/theme_switch.js"
]

# Register Desk Theme (shows up under "Desk Theme" selector)
desk_theme = {
    "atlass-ui": {
        "label": "Atlass UI",
        "theme_class": "atlass-ui",
        "css": "/assets/modern_theme/css/atlass_ui.css",
        "is_dark": False,
    }
}
