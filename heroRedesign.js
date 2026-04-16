var AC76Help = {
    addSwiper: function () {
        var swiperCSS = document.createElement("link");
        swiperCSS.rel = "stylesheet";
        swiperCSS.href = "https://cdnjs.cloudflare.com/ajax/libs/Swiper/11.0.5/swiper-bundle.min.css";
        document.head.appendChild(swiperCSS);
        var swiperJS = document.createElement("script");
        swiperJS.src = "https://cdnjs.cloudflare.com/ajax/libs/Swiper/11.0.5/swiper-bundle.min.js";
        document.head.appendChild(swiperJS);
    },
    updateReview: function () {
        var reviews = document.querySelector('#primary > .reviews');
        if (reviews) {
            reviews.closest('#primary').insertAdjacentElement('afterbegin', reviews);
            AC76Help.addWhyChoose();
        } else { setTimeout(AC76Help.updateReview, 30); }
    },
    addWhyChoose: function () {
        var reviews = document.querySelector('#primary > .reviews');
        reviews.insertAdjacentHTML('afterend', '<section class="why-choose">\n' +
            '    <div class="why-choose__inner">\n' +
            '        <div class="why-choose__heading">\n' +
            '            <h2>Why choose AllClear Travel Insurance?</h2>\n' +
            '            <p>Trusted by 3.5 million+ travellers, with over 25 years of experience</p>\n' +
            '        </div>\n' +
            '        <div class="why-choose__grid">\n' +
            '            <article class="why-choose__card">\n' +
            '                <span class="why-choose__tag">Award-winning</span>\n' +
            '                <div class="why-choose__icon">\n' +
            '                    <svg xmlns="http://www.w3.org/2000/svg" width="55" height="52" viewBox="0 0 55 52" fill="none">\n' +
            '                        <path d="M27.2995 5.81157L33.5174 18.1367L34.1237 19.3385L35.4526 19.5445L49.0806 21.658L39.2958 31.3889L38.3417 32.3378L38.5567 33.6672L40.761 47.2985L28.4956 40.9866L27.2995 40.3712L26.1034 40.9866L13.839 47.2983L16.0433 33.6672L16.2582 32.3378L15.304 31.3889L5.51929 21.658L19.1473 19.5445L20.4761 19.3385L21.0825 18.1365L27.2995 5.81157ZM27.2994 0L18.7467 16.955L0 19.8624L13.4601 33.2483L10.4279 52L27.2995 43.3173L44.1721 52L41.1399 33.2483L54.6 19.8624L35.8533 16.955L27.2994 0Z" fill="#1B2159"/>\n' +
            '                    </svg>\n' +
            '                </div>\n' +
            '                <h3>UK’s Best Customer Care</h3>\n' +
            '                <p>Proud to be voted Best Customer Care Team three years running^</p>\n' +
            '            </article>\n' +
            '            <article class="why-choose__card">\n' +
            '                <span class="why-choose__tag">Peace of mind</span>\n' +
            '                <div class="why-choose__icon">\n' +
            '                    <svg xmlns="http://www.w3.org/2000/svg" width="43" height="43" viewBox="0 0 43 43" fill="none">\n' +
            '                        <path d="M1.39526 20.1097L7.63025 15.2212V24.2761L1.39526 20.1097Z" fill="#F6F7FF"/>\n' +
            '                        <path d="M26.1498 24.2764L30.0137 23.974L33.7996 21.4663L37.2244 23.6032L41.6738 24.2764L41.9372 30.4919L39.5564 38.1222L33.7996 41.7714L28.8526 38.3466L26.1498 30.2284V24.2764Z" fill="#F6F7FF"/>\n' +
            '                        <path d="M3.54191 42.9325C1.59043 42.9325 0 41.342 0 39.3906V20.1392C0.00975739 20.11 0.00975262 20.0807 0.01951 20.0417C0.01951 19.9929 0.0390153 19.9344 0.05853 19.866C0.0780448 19.788 0.0975691 19.7294 0.117084 19.6904C0.126841 19.6709 0.136603 19.6514 0.146361 19.6319C0.175633 19.6026 0.195143 19.5831 0.214658 19.5538C0.263445 19.4952 0.302479 19.4465 0.341509 19.4172C0.361023 19.4074 0.380524 19.3782 0.400039 19.3586C0.409796 19.3489 0.419558 19.3391 0.429315 19.3196L6.68381 14.3141C6.79114 14.2263 6.84968 14.0994 6.84968 13.9628V2.54669C6.84968 1.14162 7.98154 0 9.36709 0H33.5654C34.951 0 36.0828 1.14162 36.0828 2.54669V17.3584C36.0828 17.8658 35.673 18.2756 35.1656 18.2756C34.6582 18.2756 34.2484 17.8658 34.2484 17.3584V2.54669C34.2484 2.16615 33.9362 1.84414 33.5751 1.84414H9.37683C9.00605 1.84414 8.70358 2.16615 8.70358 2.54669V23.4275C8.70358 23.5836 8.78164 23.73 8.91824 23.8178L21.9541 31.6334C22.3932 31.8969 22.5298 32.4628 22.2663 32.8922C22.1005 33.1751 21.8077 33.341 21.476 33.341C21.3101 33.341 21.1442 33.2922 21.0076 33.2141L2.53692 22.1298C2.46862 22.0907 2.39055 22.0615 2.30273 22.0615C2.22467 22.0615 2.14661 22.081 2.0783 22.12C1.9417 22.198 1.8539 22.3444 1.8539 22.5103V39.3808C1.8539 40.3175 2.61498 41.0884 3.56145 41.0884H25.5936C26.101 41.0884 26.5108 41.4982 26.5108 42.0056C26.5108 42.5129 26.101 42.9227 25.5936 42.9227H3.54191V42.9325ZM6.40083 17.0169C6.30326 17.0169 6.20569 17.0461 6.11788 17.1144L3.03453 19.5831C2.91744 19.6709 2.8589 19.8173 2.86866 19.9636C2.87842 20.11 2.95647 20.2466 3.08332 20.3149L6.16666 22.1688C6.23496 22.2078 6.31301 22.2371 6.40083 22.2371C6.47889 22.2371 6.55695 22.2176 6.62526 22.1785C6.76186 22.1005 6.84968 21.9541 6.84968 21.7882V17.4657C6.84968 17.2901 6.7521 17.134 6.59598 17.0559C6.53743 17.0364 6.46913 17.0169 6.40083 17.0169Z" fill="#1B2159"/>\n' +
            '                        <path d="M18.7236 7.31779C18.2162 7.31779 17.8064 6.90799 17.8064 6.40061C17.8064 5.89322 18.2162 5.4834 18.7236 5.4834H24.2072C24.7146 5.4834 25.1244 5.89322 25.1244 6.40061C25.1244 6.90799 24.7146 7.31779 24.2072 7.31779H18.7236Z" fill="#1B2159"/>\n' +
            '                        <path d="M14.6166 12.6747C14.1093 12.6747 13.6995 12.2649 13.6995 11.7575C13.6995 11.2501 14.1093 10.8403 14.6166 10.8403H28.316C28.8234 10.8403 29.2332 11.2501 29.2332 11.7575C29.2332 12.2649 28.8234 12.6747 28.316 12.6747H14.6166Z" fill="#1B2159"/>\n' +
            '                        <path d="M14.6166 17.0556C14.1093 17.0556 13.6995 16.6458 13.6995 16.1384C13.6995 15.631 14.1093 15.2212 14.6166 15.2212H28.316C28.8234 15.2212 29.2332 15.631 29.2332 16.1384C29.2332 16.6458 28.8234 17.0556 28.316 17.0556H14.6166Z" fill="#1B2159"/>\n' +
            '                        <path d="M14.6166 21.4369C14.1093 21.4369 13.6995 21.0271 13.6995 20.5197C13.6995 20.0124 14.1093 19.6025 14.6166 19.6025H22.4421C22.9495 19.6025 23.3593 20.0124 23.3593 20.5197C23.3593 21.0271 22.9495 21.4369 22.4421 21.4369H14.6166Z" fill="#1B2159"/>\n' +
            '                        <path d="M33.7891 42.9323C33.6428 42.9323 33.4964 42.9128 33.35 42.864C24.5586 39.9855 24.5001 28.1986 24.6952 24.6469C24.7245 24.1883 24.9294 23.759 25.2807 23.4858C25.5344 23.2809 25.8466 23.1638 26.1686 23.1638C26.2369 23.1638 26.3052 23.1736 26.3735 23.1833C26.7638 23.2419 27.1443 23.2711 27.5249 23.2711C30.1301 23.2711 31.7694 21.8368 32.6573 21.066L32.8524 20.9001C33.1159 20.6757 33.4574 20.5488 33.7989 20.5488C34.1404 20.5488 34.4819 20.6757 34.7453 20.9001L34.9795 21.105C35.8479 21.8661 37.4384 23.2711 40.0436 23.2711C40.4242 23.2711 40.8242 23.2419 41.2243 23.1833C41.2926 23.1736 41.3609 23.1736 41.4292 23.1736C41.7512 23.1736 42.0634 23.2809 42.3171 23.4956C42.6586 23.7785 42.8733 24.1981 42.9025 24.6567C43.0977 28.1986 43.0294 39.9953 34.2575 42.864C34.1014 42.903 33.9452 42.9323 33.7891 42.9323ZM26.9589 25.0958C26.8419 25.0958 26.7345 25.1348 26.6565 25.2128C26.5687 25.2909 26.5101 25.408 26.5101 25.5348C26.4223 29.3792 26.9492 38.5707 33.6428 41.0198C33.6915 41.0393 33.7403 41.0491 33.7989 41.0491C33.8477 41.0491 33.9062 41.0393 33.955 41.0198C40.6486 38.5902 41.1755 29.3792 41.0876 25.5348C41.0876 25.408 41.0291 25.3007 40.9413 25.2128C40.8535 25.1348 40.7462 25.0958 40.6388 25.0958H40.6095C40.4242 25.1055 40.229 25.1153 40.0436 25.1153C37.1652 25.1153 35.2625 23.7785 34.0916 22.7638C34.0038 22.6954 33.9062 22.6564 33.7989 22.6564C33.6916 22.6564 33.594 22.6954 33.5062 22.7638C32.306 23.7688 30.3935 25.1153 27.5444 25.1153C27.359 25.1153 27.1736 25.1055 26.9882 25.0958H26.9589Z" fill="#1B2159"/>\n' +
            '                    </svg>\n' +
            '                </div>\n' +
            '                <h3>Comprehensive Medical Cover</h3>\n' +
            '                <p>Unlimited medical and repatriation cover available with 24/7 English-speaking emergency helpline</p>\n' +
            '            </article>\n' +
            '            <article class="why-choose__card">\n' +
            '                <span class="why-choose__tag">All-inclusive</span>\n' +
            '                <div class="why-choose__icon">\n' +
            '                    <svg xmlns="http://www.w3.org/2000/svg" width="49" height="49" viewBox="0 0 49 49" fill="none">\n' +
            '                        <path d="M32.6578 32.1139L40.5416 25.231L46.1458 17.0804L47.9583 10.6533L46.4238 4.84889L42.165 1.41293L37.5504 0.957031L34.8261 2.10233L32.2686 4.12608L28.1322 1.32396L23.7844 0.957031L19.8814 2.94741L16.7124 7.29519V15.001L20.7266 21.517L26.9535 28.6336L32.6578 32.1139Z" fill="#F6F7FF"/>\n' +
            '                        <path d="M6.74926 27.7661H1.04492V47.8702H6.74926V27.7661Z" fill="#F6F7FF"/>\n' +
            '                        <path d="M24.9745 48.9261C21.8833 48.9261 12.7763 46.0128 9.01793 44.7674C8.9623 44.7452 8.90675 44.7452 8.85112 44.7452C8.73993 44.7452 8.63986 44.7786 8.5509 44.8452C8.41749 44.9454 8.33964 45.101 8.33964 45.2567V47.8809C8.33964 48.4591 7.8726 48.9261 7.29438 48.9261H1.04524C0.467022 48.9261 0 48.4591 0 47.8809V27.5877C0 27.0095 0.467022 26.5425 1.04524 26.5425H7.29438C7.8726 26.5425 8.33964 27.0095 8.33964 27.5877V31.8577C8.33964 32.0244 8.4286 32.1912 8.57312 32.2802C8.66208 32.3358 8.76216 32.3691 8.85112 32.3691C8.91786 32.3691 8.9846 32.358 9.05127 32.3246C10.1744 31.8465 12.3983 31.0459 14.6333 31.0459C15.6674 31.0459 16.557 31.2238 17.2797 31.5686C17.958 31.891 18.3806 32.4025 18.8031 32.8917C19.4814 33.6923 20.1819 34.5263 22.2724 34.5263C22.6728 34.5263 23.1286 34.493 23.6179 34.4374C24.1516 34.3706 24.6742 34.3373 25.1746 34.3373C28.9219 34.3373 30.9012 36.3054 31.5016 38.1513C31.5683 38.3626 31.7685 38.5071 31.9909 38.5071C32.0353 38.5071 32.0799 38.5071 32.1243 38.4849L37.3839 37.0949C37.9288 36.9504 38.6848 36.7503 39.4521 36.7503C40.7753 36.7503 41.6649 37.3618 42.1875 38.6294C43.3106 41.3537 42.2542 42.0543 41.9095 42.2877C38.8183 44.3337 28.3214 48.9261 24.9745 48.9261ZM14.6222 33.1475C12.8764 33.1475 10.4524 33.8369 8.59542 34.8711C8.43971 34.96 8.33964 35.1268 8.33964 35.3158V41.9653C8.33964 42.1877 8.48423 42.3767 8.68438 42.4546C10.0187 42.8994 21.7943 46.8357 24.9745 46.8357C27.5319 46.8357 36.8613 42.9216 40.2861 40.8311C40.4751 40.7199 40.5752 40.4864 40.5196 40.264C40.4639 40.0416 40.3639 39.7637 40.2305 39.43C40.1082 39.1187 39.9525 38.9408 39.7634 38.8851C39.6745 38.8518 39.5633 38.8296 39.4299 38.8296C39.0629 38.8296 38.5292 38.963 37.9732 39.1187L30.5787 41.0646C30.5676 41.0646 30.5565 41.0757 30.5453 41.0757L30.0339 41.2537C28.1769 41.8986 26.2421 42.5213 24.7965 42.5213C24.4741 42.5213 24.1961 42.4879 23.9404 42.4323C23.0285 42.21 21.2939 41.7763 20.0374 41.4649C19.4703 41.3204 19.1367 40.7533 19.2813 40.1973C19.4258 39.6413 19.9929 39.2966 20.5489 39.43C21.8054 39.7414 23.5289 40.1751 24.4408 40.3974C24.5519 40.4308 24.6853 40.4419 24.841 40.4419C25.5971 40.4419 26.9649 40.0972 29.1443 39.3522C29.2777 39.3077 29.3778 39.2077 29.4445 39.0854C29.5001 38.963 29.5112 38.8185 29.4556 38.6851C29.3556 38.4293 29.1554 38.0401 28.7551 37.6509C28.1991 37.106 27.1205 36.45 25.1635 36.45C24.7632 36.45 24.3184 36.4834 23.8736 36.539C23.3065 36.6057 22.7616 36.6502 22.2613 36.6502C19.4258 36.6502 18.2027 35.4715 17.1908 34.2706C16.8461 33.8591 16.6237 33.6034 16.3679 33.4811C15.9232 33.2587 15.3227 33.1475 14.6222 33.1475ZM2.61312 28.633C2.33512 28.633 2.10159 28.8665 2.10159 29.1445V46.313C2.10159 46.591 2.33512 46.8246 2.61312 46.8246H5.73771C6.01564 46.8246 6.24919 46.591 6.24919 46.313V29.1445C6.24919 28.8665 6.01564 28.633 5.73771 28.633H2.61312Z" fill="#1B2159"/>\n' +
            '                        <path d="M32.2689 33.3252C32.0576 33.3252 31.8574 33.2696 31.6906 33.1473C31.0346 32.7136 15.6118 22.3503 15.6118 10.7526C15.6118 4.12533 19.6037 0 26.0308 0C29.3777 0 30.79 1.35658 31.913 2.4463C32.0131 2.54637 32.1354 2.59089 32.2689 2.59089C32.4023 2.59089 32.5246 2.54637 32.6246 2.4463C33.7477 1.35658 35.1377 0.0111258 38.518 0.0111258C44.9451 0.0111258 48.937 4.12533 48.937 10.7637C48.937 22.3502 33.5143 32.7247 32.8582 33.1584C32.6691 33.2585 32.469 33.3252 32.2689 33.3252ZM26.0197 2.10159C18.514 2.10159 17.7023 8.15059 17.7023 10.7526C17.7023 19.7372 28.6105 28.3548 31.9575 30.7789C32.0465 30.8456 32.1577 30.8789 32.2577 30.8789C32.3689 30.8789 32.469 30.8456 32.558 30.7789C35.9049 28.3437 46.8243 19.715 46.8243 10.7526C46.8243 8.7177 46.2238 2.10159 38.5069 2.10159C35.9828 2.10159 35.1154 2.93556 34.0257 3.99193C33.6588 4.3477 33.2918 4.69244 32.9026 5.00378C32.7136 5.14837 32.4912 5.22615 32.2577 5.22615C32.0242 5.22615 31.8018 5.14837 31.6239 5.00378C31.2458 4.71467 30.9011 4.39222 30.5009 4.00304C29.4 2.93556 28.5215 2.10159 26.0197 2.10159Z" fill="#1B2159"/>\n' +
            '                        <path d="M24.9076 18.492C24.6296 18.492 24.3627 18.3808 24.1626 18.1807C21.4384 15.4342 20.3042 12.3207 20.8824 9.19611C21.2493 7.18344 22.6059 5.72685 24.3183 5.47107C24.3739 5.45996 24.4295 5.45996 24.4851 5.45996C24.9966 5.45996 25.4302 5.84915 25.5081 6.36063C25.5526 6.63863 25.4747 6.91663 25.3079 7.139C25.1411 7.36137 24.8965 7.50596 24.6185 7.55041C23.6289 7.695 23.0952 8.69574 22.9395 9.57418C22.3835 12.632 24.107 15.1451 25.6527 16.7018C25.8528 16.902 25.9529 17.1688 25.9529 17.4468C25.9529 17.7248 25.8417 17.9917 25.6416 18.1807C25.4414 18.3808 25.1856 18.492 24.9076 18.492Z" fill="#1B2159"/>\n' +
            '                    </svg>\n' +
            '                </div>\n' +
            '                <h3>Specialist Travel Insurance</h3>\n' +
            '                <p>Cover for all ages and medical conditions. 99.5% of our customers are offered cover⁴</p>\n' +
            '            </article>\n' +
            '        </div>\n' +
            '    </div>\n' +
            '</section>');
        AC76Help.addInsuranceCustomize();
    },
    addInsuranceCustomize: function () {
        var insuranceCover = document.querySelector('#primary > .why-choose');
        insuranceCover.insertAdjacentHTML('afterend', '<section class="insurance-customize insurance-customize-cover">\n' +
            '    <div class="insurance-customize__inner">\n' +
            '        <div class="insurance-customize__header">\n' +
            '            <h2>Customise Your Travel Insurance</h2>\n' +
            '            <p>Enhance your policy with optional cover for cruises, gadgets, natural disasters and more to protect what matters most – for a Travel Insurance policy that’s built around you.</p>\n' +
            '        </div>\n' +
            '        <div class="insurance-customize__slider swiper">\n' +
            '            <div class="swiper-wrapper">\n' +
            '                <div class="swiper-slide">\n' +
            '                    <article class="insurance-customize__card">\n' +
            '                        <div class="insurance-customize__media">\n' +
            '                            <img src="https://assets-manager.abtasty.com/a9568de148d7aa28be763da058c849af/account/cruise-cover.jpg" alt="Cruise Cover">\n' +
            '                        </div>\n' +
            '                        <div class="insurance-customize__content">\n' +
            '                            <h3>Cruise Cover</h3>\n' +
            '                            <p>Protection against cruise-specific mishaps, like cabin confinement or missed departures.</p>\n' +
            '                        </div>\n' +
            '                    </article>\n' +
            '                </div>\n' +
            '                <div class="swiper-slide">\n' +
            '                    <article class="insurance-customize__card">\n' +
            '                        <div class="insurance-customize__media">\n' +
            '                            <img src="https://assets-manager.abtasty.com/a9568de148d7aa28be763da058c849af/account/gadget-cover.jpg" alt="Gadget Cover">\n' +
            '                        </div>\n' +
            '                        <div class="insurance-customize__content">\n' +
            '                            <h3>Gadget Cover</h3>\n' +
            '                            <p>Covers loss, damage, and/or theft for valuable items up to £2,500 in total. Suitable for sports equipment and musical instruments.</p>\n' +
            '                        </div>\n' +
            '                    </article>\n' +
            '                </div>\n' +
            '                <div class="swiper-slide">\n' +
            '                    <article class="insurance-customize__card">\n' +
            '                        <div class="insurance-customize__media">\n' +
            '                            <img src="https://assets-manager.abtasty.com/a9568de148d7aa28be763da058c849af/account/natural-disaster.jpg" alt="Natural Disaster">\n' +
            '                        </div>\n' +
            '                        <div class="insurance-customize__content">\n' +
            '                            <h3>Natural Disaster</h3>\n' +
            '                            <p>Cover for unused travel, accommodation, and other pre-paid charges if a natural disaster occurs.</p>\n' +
            '                        </div>\n' +
            '                    </article>\n' +
            '                </div>\n' +
            '                <div class="swiper-slide">\n' +
            '                    <article class="insurance-customize__card">\n' +
            '                        <div class="insurance-customize__media">\n' +
            '                            <img src="https://assets-manager.abtasty.com/a9568de148d7aa28be763da058c849af/account/winter-sports.jpg" alt="Winter Sports">\n' +
            '                        </div>\n' +
            '                        <div class="insurance-customize__content">\n' +
            '                            <h3>Winter Sports</h3>\n' +
            '                            <p>Protect yourself against accidents whilst skiing, snowboarding and enjoying other winter sports.</p>\n' +
            '                        </div>\n' +
            '                    </article>\n' +
            '                </div>\n' +
            '                <div class="swiper-slide">\n' +
            '                    <article class="insurance-customize__card">\n' +
            '                        <div class="insurance-customize__media">\n' +
            '                            <img src="https://assets-manager.abtasty.com/a9568de148d7aa28be763da058c849af/account/golf-cover.jpg" alt="Golf Cover">\n' +
            '                        </div>\n' +
            '                        <div class="insurance-customize__content">\n' +
            '                            <h3>Golf Cover</h3>\n' +
            '                            <p>Protects your golf equipment including cover for green fees.</p>\n' +
            '                        </div>\n' +
            '                    </article>\n' +
            '                </div>\n' +
            '                <div class="swiper-slide">\n' +
            '                    <article class="insurance-customize__card">\n' +
            '                        <div class="insurance-customize__media">\n' +
            '                            <img src="https://assets-manager.abtasty.com/a9568de148d7aa28be763da058c849af/account/travelling-companion.jpg" alt="Travelling Companion">\n' +
            '                        </div>\n' +
            '                        <div class="insurance-customize__content">\n' +
            '                            <h3>Travelling Companion</h3>\n' +
            '                            <p>Cover the cost of your companion\'s cancellation if you are not able to travel due to your pre-existing medical conditions.</p>\n' +
            '                        </div>\n' +
            '                    </article>\n' +
            '                </div>\n' +
            '            </div>\n' +
            '            <div class="insurance-customize__nav">\n' +
            '                <button class="insurance-customize__arrow insurance-customize__arrow--prev" type="button" aria-label="Previous slide">\n' +
            '                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" style="transform: scaleX(-1);)">\n' +
            '                        <path d="M8.57146 2.85718L7.56432 3.86432L11.55 7.85718H2.85718V9.28575H11.55L7.56432 13.2786L8.57146 14.2857L14.2857 8.57146L8.57146 2.85718Z" fill="#333333"/>\n' +
            '                    </svg>\n' +
            '                </button>\n' +
            '                <div class="insurance-customize__pagination swiper-pagination"></div>\n' +
            '                <button class="insurance-customize__arrow insurance-customize__arrow--next" type="button" aria-label="Next slide">\n' +
            '                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">\n' +
            '                        <path d="M8.57146 2.85718L7.56432 3.86432L11.55 7.85718H2.85718V9.28575H11.55L7.56432 13.2786L8.57146 14.2857L14.2857 8.57146L8.57146 2.85718Z" fill="#333333"/>\n' +
            '                    </svg>\n' +
            '                </button>\n' +
            '            </div>\n' +
            '        </div>\n' +
            '    </div>\n' +
            '</section>');
        AC76Help.initInsuranceCustomize();
    },
    initInsuranceCustomize: function () {
        if (typeof Swiper !== "undefined") {
            var insuranceCustomizeSlider = new Swiper('.insurance-customize-cover .insurance-customize__slider', {
                slidesPerView: 1.15,
                spaceBetween: 24,
                speed: 700,
                grabCursor: true,
                watchOverflow: true,
                pagination: {
                    el: '.insurance-customize-cover .insurance-customize__pagination',
                    clickable: true
                },
                navigation: {
                    nextEl: '.insurance-customize-cover .insurance-customize__arrow--next',
                    prevEl: '.insurance-customize-cover .insurance-customize__arrow--prev'
                },
                breakpoints: {
                    768: {
                        slidesPerView: 2.33,
                        spaceBetween: 24
                    },
                    1024: {
                        slidesPerView: 2.75,
                        spaceBetween: 24
                    },
                    1260: {
                        slidesPerView: 3.33,
                        spaceBetween: 24
                    }
                }
            });
        } else { setTimeout(AC76Help.initInsuranceCustomize, 100); }
    },
};
AC76Help.addSwiper();
(function pollForAC76() {
    if (window.AC76) return;
    var trust = document.querySelector('#primary > .reviews');
    if (trust) {
        window.AC76 = { experiment: 'AC76', variation: 'Variation 1.0.0.2', version: 'All Devices' };
        console.log(AC76);
        AC76Help.updateReview();
    } else { setTimeout(pollForAC76, 30); }
})();
