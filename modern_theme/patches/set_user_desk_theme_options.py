import frappe
from frappe.custom.doctype.property_setter.property_setter import make_property_setter


def execute():
	# Ensure Desk Theme field is visible and includes Atlass UI option
	make_property_setter(
		doctype="User",
		fieldname="desk_theme",
		property="hidden",
		value="0",
		property_type="Check",
		for_doctype=False,
	)

	make_property_setter(
		doctype="User",
		fieldname="desk_theme",
		property="options",
		value="Light\nDark\nAutomatic\nAtlass UI",
		property_type="Text",
		for_doctype=False,
	)

	frappe.clear_cache(doctype="User")
