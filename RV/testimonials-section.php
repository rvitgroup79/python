
<?php
include "wp-load.php";
$argss = array(
            'post_type' => 'testimonial',
            'post_status' => 'publish',
            'posts_per_page' => -1
        );
        $testimonial_results = new wp_query($argss);

?>
       <section class="testimonials_sec p-80">
        <div class="container">
            <div class="heading-outer text-center pb-5">
                <h2 class="common-heading">You’re in <span class="clr-red">good company</span>. Our customers love<span
                        class="clr-red" style="vertical-align:middle;">♥</span>us.</h2>
            </div>
            <div class="testimonials-slider mt-md-5">
            <?php while( $testimonial_results->have_posts() ):$testimonial_results->the_post();  ?>
                <div class="testimonials-slide slick-slide">
                    <div class="row">
                        <div class="col-md-5"> 
                            <div class="testimonials-slide-thumb">
                                <img src=<?php echo get_the_post_thumbnail_url(); ?> alt="">
                            </div>
                        </div>
                        <div class="col-md-7">
                            <div class="testimonials-slide-content">
                                <i class="fas fa-quote-left"></i>
                                <p><?php the_content(); ?> </p>
                                <div class="client-details mt-md-4">
                                    <span><?php the_title(); ?> </span>
                                    <p><?php the_excerpt(); ?></p>
                                    <!-- <i class="sprite sprite-client-company1"></i> -->
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
          <?php endwhile;
        wp_reset_postdata(); ?>
            </div>
            <div class="text-center mt-5 pt-xl-5">
            <a href="https://rvtechnologies.com/testimonials/" class="common-btn transparent-red">See All Testimonials</a>
        </div>
        </div>
    </section>