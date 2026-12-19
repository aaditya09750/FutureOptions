<?php
/**
 * Template Name: Future Options Homepage
 * Template Post Type: page
 */

defined( 'ABSPATH' ) || exit;

$fo_asset_base = get_stylesheet_directory_uri() . '/assets/homepage';

add_action( 'wp_enqueue_scripts', function () use ( $fo_asset_base ) {
	wp_enqueue_style(
		'foh-google-fonts',
		'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
		array(),
		null
	);
	wp_enqueue_style(
		'foh-swiper-style',
		$fo_asset_base . '/vendor/swiper.min.css',
		array(),
		'11.0.0'
	);
	wp_enqueue_style(
		'foh-homepage-style',
		$fo_asset_base . '/css/style.css',
		array( 'foh-google-fonts', 'foh-swiper-style' ),
		'2.0.0'
	);
	wp_enqueue_script(
		'foh-gsap',
		$fo_asset_base . '/vendor/gsap.min.js',
		array(),
		'3.12.5',
		true
	);
	wp_enqueue_script(
		'foh-scrolltrigger',
		$fo_asset_base . '/vendor/ScrollTrigger.min.js',
		array( 'foh-gsap' ),
		'3.12.5',
		true
	);
	wp_enqueue_script(
		'foh-lenis',
		$fo_asset_base . '/vendor/lenis.min.js',
		array(),
		'1.1.18',
		true
	);
	wp_enqueue_script(
		'foh-swiper',
		$fo_asset_base . '/vendor/swiper-bundle.min.js',
		array(),
		'11.0.0',
		true
	);
	wp_enqueue_script(
		'foh-homepage-script',
		$fo_asset_base . '/js/main.js',
		array( 'foh-scrolltrigger', 'foh-lenis', 'foh-swiper' ),
		'2.0.0',
		true
	);
} );

?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'foh-page' ); ?> id="top">
<?php wp_body_open(); ?>
<?php
$fo_body_file = __DIR__ . '/index-body.html';
if ( file_exists( $fo_body_file ) ) {
	$fo_body_html = file_get_contents( $fo_body_file );
	$fo_body_html = str_replace( 'assets/', $fo_asset_base . '/', $fo_body_html );
	echo $fo_body_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
}
?>
<script>
window.FO_CONSULT_URL   = "<?php echo esc_url( home_url( '/contact-us/' ) ); ?>";
window.FO_DEMO_URL      = "<?php echo esc_url( home_url( '/contact-us/' ) ); ?>";
window.FO_PROFILE_URL   = "<?php echo esc_url( home_url( '/about-us/' ) ); ?>";
window.FO_JOBS_URL      = "<?php echo esc_url( home_url( '/jobs/' ) ); ?>";
window.FO_CANDIDATE_URL = "<?php echo esc_url( home_url( '/candidate-registration/' ) ); ?>";
window.FO_RESOURCES_URL = "<?php echo esc_url( home_url( '/resources/' ) ); ?>";
window.FO_PRIVACY_URL   = "<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>";
window.FO_COOKIES_URL   = "<?php echo esc_url( home_url( '/cookie-policy/' ) ); ?>";
</script>
<?php wp_footer(); ?>
</body>
</html>
