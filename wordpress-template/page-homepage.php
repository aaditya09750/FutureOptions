<?php
/**
 * Template Name: Future Options Homepage
 * Description: WordPress-friendly custom page template for Future Options Consulting Ltd. Homepage.
 *
 * Setup:
 * 1. Copy `homepagehtml/assets` into your active theme directory as `assets/homepage/`.
 * 2. Copy `homepagehtml/wordpress-template/index-body.html` into `assets/homepage/index-body.html`.
 * 3. Copy this file (`page-homepage.php`) into your active theme root.
 * 4. In wp-admin -> Pages -> Add Page, choose "Future Options Homepage" as Template.
 */

if ( ! defined( 'ABSPATH' ) ) {
  exit;
}

$fo_asset_base = trailingslashit( get_stylesheet_directory_uri() ) . 'assets/homepage';
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo( 'charset' ); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <?php wp_head(); ?>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
  <link rel="stylesheet" href="<?php echo esc_url( $fo_asset_base . '/css/style.css' ); ?>">
  <script>
    /* Optional WordPress URL overrides */
    window.FO_CONSULT_URL = window.FO_CONSULT_URL || "";
    window.FO_DEMO_URL = window.FO_DEMO_URL || "";
    window.FO_PROFILE_URL = window.FO_PROFILE_URL || "";
    window.FO_JOBS_URL = window.FO_JOBS_URL || "";
    window.FO_CANDIDATE_URL = window.FO_CANDIDATE_URL || "";
    window.FO_RESOURCES_URL = window.FO_RESOURCES_URL || "";
    window.FO_PRIVACY_URL = window.FO_PRIVACY_URL || "";
    window.FO_COOKIES_URL = window.FO_COOKIES_URL || "";
  </script>
</head>
<body <?php body_class( 'foh-page' ); ?> id="top">
<?php wp_body_open(); ?>

<?php
  $html_file = get_stylesheet_directory() . '/assets/homepage/index-body.html';
  if ( file_exists( $html_file ) ) {
    $markup = file_get_contents( $html_file );
    echo str_replace( 'assets/', esc_url( $fo_asset_base ) . '/', $markup );
  } else {
    echo '<main class="foh-container" style="padding:48px 24px"><h1>Future Options Consulting Ltd.</h1><p>Upload <code>index-body.html</code> into <code>assets/homepage/</code> inside your active theme.</p></main>';
  }
?>

<script src="<?php echo esc_url( $fo_asset_base . '/js/main.js' ); ?>" defer></script>
<?php wp_footer(); ?>
</body>
</html>
