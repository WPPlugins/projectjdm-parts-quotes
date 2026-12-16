<?php
/**
 * Plugin Name: ProjectJDM Parts Quotes
 * Description: Compare two itemized auto parts quotes and their installed costs. Publish a starting quote with a block or shortcode.
 * Version: 1.1.0
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * Author: ProjectJDM
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html
 * Text Domain: projectjdm-parts-quotes
 *
 * @package ProjectJDM_Parts_Quotes
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register scripts and the dynamic block. Only enqueue the calculator on use.
 */
function projectjdm_register_parts_quotes() {
	wp_register_script(
		'projectjdm-parts-quotes',
		plugins_url( 'assets/quotes.js', __FILE__ ),
		array( 'wp-i18n' ),
		'1.1.0',
		true
	);
	wp_set_script_translations( 'projectjdm-parts-quotes', 'projectjdm-parts-quotes' );

	wp_register_script(
		'projectjdm-parts-quotes-editor',
		plugins_url( 'assets/editor.js', __FILE__ ),
		array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n' ),
		'1.1.0',
		true
	);
	wp_set_script_translations( 'projectjdm-parts-quotes-editor', 'projectjdm-parts-quotes' );

	register_block_type(
		__DIR__,
		array( 'render_callback' => 'projectjdm_render_parts_block' )
	);
	add_shortcode( 'projectjdm_parts_quotes', 'projectjdm_render_parts_quotes' );
}
add_action( 'init', 'projectjdm_register_parts_quotes' );

/**
 * Preserve an explicit block toggle independently of shortcode string values.
 *
 * @param array $attributes Block attributes.
 * @return string
 */
function projectjdm_render_parts_block( $attributes ) {
	$attributes['show_planner'] = isset( $attributes['showPlanner'] ) && true === $attributes['showPlanner'] ? 'yes' : 'no';
	return '<div ' . get_block_wrapper_attributes() . '>' . projectjdm_render_parts_quotes( $attributes ) . '</div>';
}

/**
 * Render local calculator markup. Only public, validated starting prices are
 * copied into the markup. There is no form or server-side quote handler.
 *
 * @param array|string $attributes Optional shortcode attributes.
 * @return string
 */
function projectjdm_render_parts_quotes( $attributes = array() ) {
	$options = shortcode_atts(
		array(
			'show_planner' => 'no',
			'parts'        => '',
			'shipping'     => '',
			'installation' => '',
			'extras'       => '',
		),
		$attributes,
		'projectjdm_parts_quotes'
	);

	wp_enqueue_script( 'projectjdm-parts-quotes' );
	$prices = array();
	foreach ( array( 'parts', 'shipping', 'installation', 'extras' ) as $cost ) {
		$value    = $options[ $cost ];
		$prices[] = is_string( $value ) && preg_match( '/\A[0-9]{1,7}(?:\.[0-9]{1,2})?\z/', $value ) ? $value : '';
	}

	$html  = '<projectjdm-parts-quotes data-start="' . esc_attr( implode( ',', $prices ) ) . '">';
	$html .= '<noscript>' . esc_html__( 'Enable JavaScript to compare parts quotes.', 'projectjdm-parts-quotes' ) . '</noscript>';
	if ( 'yes' === $options['show_planner'] ) {
		$url   = 'https://projectjdm.org/tools/shop-planner?utm_source=wordpress&utm_medium=referral&utm_campaign=shop_tools&utm_content=wp_directory';
		$html .= '<a slot="planner" href="' . esc_url( $url ) . '" target="_blank" rel="noopener noreferrer nofollow" referrerpolicy="no-referrer">';
		$html .= esc_html__( 'Check fitment and plan your build on ProjectJDM', 'projectjdm-parts-quotes' );
		$html .= '<span aria-hidden="true"> ↗</span><span class="screen-reader-text"> ' . esc_html__( '(opens in a new tab)', 'projectjdm-parts-quotes' ) . '</span></a>';
	}
	return $html . '</projectjdm-parts-quotes>';
}
