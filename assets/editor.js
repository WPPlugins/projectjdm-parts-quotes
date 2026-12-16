/* ProjectJDM Parts Quotes | GPL-2.0-or-later */
( function ( wp ) {
	'use strict';
	const { __ } = wp.i18n;
	const el = wp.element.createElement;
	const { TextControl, ToggleControl } = wp.components;
	const fields = [
		[ 'parts', __( 'Parts', 'projectjdm-parts-quotes' ) ],
		[ 'shipping', __( 'Shipping', 'projectjdm-parts-quotes' ) ],
		[ 'installation', __( 'Installation', 'projectjdm-parts-quotes' ) ],
		[ 'extras', __( 'Extras', 'projectjdm-parts-quotes' ) ],
	];
	wp.blocks.registerBlockType( 'projectjdm/parts-quotes', {
		edit: function Edit( { attributes, setAttributes } ) {
			const props = wp.blockEditor.useBlockProps();
			return el( 'div', props,
				el( 'strong', null, __( 'Compare parts quotes', 'projectjdm-parts-quotes' ) ),
				el( 'p', null, __( 'Visitors compare two installed totals. Optionally publish your starting prices in Quote A. Use USD without commas or symbols. Leave unknown costs blank and enter 0 for included costs.', 'projectjdm-parts-quotes' ) ),
				el( 'div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' } },
					fields.map( ( [ key, label ] ) => el( TextControl, {
						key,
						label,
						value: attributes[ key ],
						onChange: value => setAttributes( { [ key ]: value } ),
						help: attributes[ key ] && ! /^\d{1,7}(?:\.\d{1,2})?$/.test( attributes[ key ] )
							? __( 'This price will be blank. Enter 0 to 9999999.99 with up to two decimal places.', 'projectjdm-parts-quotes' )
							: undefined,
						__next40pxDefaultSize: true,
						__nextHasNoMarginBottom: true,
					} ) )
				),
				el( ToggleControl, {
					label: __( 'Show an external link to the ProjectJDM planner', 'projectjdm-parts-quotes' ),
					help: __( 'Adds a link to projectjdm.org/tools/shop-planner in a new tab for fitment planning. The link includes fixed campaign tags to identify WordPress directory referrals. No prices or visitor identifiers are added.', 'projectjdm-parts-quotes' ),
					checked: attributes.showPlanner,
					onChange: showPlanner => setAttributes( { showPlanner } ),
					__nextHasNoMarginBottom: true,
				} ),
				el( 'small', null, __( 'Preview the page to try the calculator. Prices entered here are public.', 'projectjdm-parts-quotes' ) )
			);
		},
		save: () => null,
	} );
} )( window.wp );
