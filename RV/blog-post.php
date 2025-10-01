<?php
include "wp-load.php";
if ( is_page( array( 'mobile-game-development-company' ) ) ){
   ?>
<section class="our_blog p-100 bg-light">
<?php } 
else{
?>
<section class="our_blog p-100 bg-light">
    <?php
}

?>
<div class="container">
    <div class="heading-outer text-center pb-0">
        <h2 class="common-heading mb-2">Words of <span class="clr-red">Wisdom</span></h2>
        <p>Where we share insights, industry trends, opinions, tips. It's all here.</p>
    </div>
    <div class="row">
      <?php
      $paged = (get_query_var('paged')) ? get_query_var('paged') : 1;
      if ( is_page('cms-development') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'cms-development');
        
      }
     
      elseif ( is_page('mobile-app-development-company') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'mobile-app-development');
        
      }
      elseif ( is_page('web-development-services-company') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'web-design-development');
        
      }
      elseif ( is_page('mvp-development') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'mvp-development');
        
      }
      elseif ( is_page('mobile-game-development-company') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'game-development');
        
      }
      elseif ( is_page('hire-developers') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'hire-developers');
        
      }
      elseif ( is_page('ecommerce-development-services-company') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'e-commerce');
        
      }
      elseif ( is_page('digital-marketing-services-company') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'digital-marketing-services');
        
      }
      elseif ( is_page('manual-software-testing') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'testing-services');
        
      }
      elseif ( is_page('metaverse') ){
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged, 'category_name' => 'metaverse-development');
        
      }

      else{
        $args = array('post_type'=>'post','showposts'=>'3','order'=>'DESC','posts_per_page'=>6, 'paged' => $paged);

      }
        $the_query = new WP_Query( $args ); 
        if ( $the_query->have_posts() ) {
            while ( $the_query->have_posts() ) {
                $the_query->the_post();?>
        <div class="col-sm-6 col-lg-4 mt-5">
            <div class="blog-box">
                <div class="blog-box-thumb">
                <?php 
                $large_image_url = wp_get_attachment_image_src( get_post_thumbnail_id(), 'large');
                 echo '<img class="lazy" data-src="' . $large_image_url[0] . '" title="' . the_title_attribute('echo=0') . '" width="381" height="247" >';
             //  the_post_thumbnail( 'large', array( 'sizes' => '(max-width:320px) 145px, (max-width:425px) 220px, 500px' ) ); ?>
                </div>
                <div class="blog-box-content">
                    <span class="post_date"><?php echo get_the_date(); ?></span>
                    <h5><a href="<?php the_permalink(); ?>"><?php  echo wp_trim_words( get_the_title(), 10 );
                            ?></a></h5>
                    <p><?php wp_trim_words( get_the_content(), 10, '...' ); ?></p>
                </div>
                <div class="blog-box-foot">
                    <p>By <?php 
                   global $post;
                    $date = get_the_date('Y-m-d');
                    //	print_r($date);
                        if ( $date >= "2021-11-19" ) {
                    $author_name =  get_post_meta( $post->ID, '_author_name', true ); 
                    echo $author_name;
                        }
                    else{
                        the_author();
                    }
                    
                    
                    ?></p>
                    <div class="text-right"><a href="<?php the_permalink(); ?>">Read Post <i
                                class="fas fa-long-arrow-alt-right"></i></a></div>
                </div>
            </div>
        </div>
            <?php
            }
            wp_reset_postdata();
        } 


?>
</div>
</div>
</section>