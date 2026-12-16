=== ProjectJDM Parts Quotes ===
Tags: parts, quote comparison, calculator, automotive
Requires at least: 6.3
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.1.0
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html

Compare two auto parts quotes including shipping, installation and extras. Publish starting prices or let visitors enter both quotes.

== Description ==

A cheaper part can cost more once it arrives and gets installed. Add a side-by-side comparison to a product page, service menu or buying guide. Each quote has four lines in US dollars.

* Parts
* Shipping
* Installation
* Extras such as taxes, duties and hardware

Enter zero for a confirmed free or included cost. Leave unknown costs blank. The calculator waits until both quotes are complete to name the lower total. Visitors can show the difference on each line and change the amounts to test different options.

A parts seller can publish a starting quote with some or all of the first column filled in. These prices are public and editable by visitors in their browser. Updating them in the editor changes the published starting quote. This plugin does not change catalog prices, create orders or determine part compatibility.

= Privacy and optional external link =

The calculator runs locally using JavaScript served by your WordPress site. It sets no cookies and makes no requests to external services. Visitor entries stay on the page. The plugin has no data collection endpoint and needs no account or API key.

The external link is off by default. Enable the block toggle or explicitly add `show_planner="yes"` to show an optional link to the ProjectJDM fitment planner at projectjdm.org/tools/shop-planner. Only opening that link visits ProjectJDM in a new tab. Four fixed campaign values identify WordPress directory referrals. The link includes no prices, site URL or visitor identifiers. Like other websites, the destination receives ordinary browser request information when visited.

== Installation ==

1. Install and activate ProjectJDM Parts Quotes.
2. Add the Parts Quote Comparison block to a page or post. Optionally enter public starting prices in Quote A.
3. Preview the page and try two quotes. Publish when ready.

For a shortcode, use a Shortcode block with one of these examples.

Blank comparison with no external link

`[projectjdm_parts_quotes]`

Starting prices for Quote A with no external link

`[projectjdm_parts_quotes parts="680" shipping="125" installation="165" extras="35"]`

Blank comparison with the optional external planner link enabled

`[projectjdm_parts_quotes show_planner="yes"]`

== Frequently Asked Questions ==

= Why is a total missing? =

Complete all four costs on that side. Enter 0 if a cost is already included. Check that both quotes cover the same part number, hardware and work.

= How should I format prices? =

Use USD with a decimal point and up to two decimal places. A line can be 0 to 9999999.99. Use plain numbers without commas or currency symbols for starting prices in the block or shortcode. Invalid starting prices appear blank.

= What does Clear do? =

Clear empties both columns in the browser. When the site has provided prices, Restore starting prices brings back Quote A. A visitor cannot edit the saved page.

= What does the calculator require? =

Use a modern browser with JavaScript enabled and a theme that loads WordPress footer scripts. No store plugin is required.

== Screenshots ==

1. A visitor compares two installed totals and expands the differences on each cost line.
2. A phone displays Quote A with public starting prices and space for a second quote.

== Changelog ==

= 1.1.0 =
* Add a block editor interface, public starting prices, translations support and a restore option.
* Keep the shortcode and an optional external planner link that is off by default.

= 1.0.0 =
* Initial standalone shortcode for comparing two parts quotes.
