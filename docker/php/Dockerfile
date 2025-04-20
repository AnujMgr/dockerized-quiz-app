# use PHP 8.2
FROM php:8.2-fpm

# Install Additional System Dependencies
RUN apt-get update && apt-get install -y \
  libzip-dev \
  zip

# Clear cache
RUN apt-get update && apt-get install -y \
  libfreetype-dev \
  libjpeg62-turbo-dev \
  libpng-dev \
  zlib1g-dev \
  libzip-dev \
  unzip \
  && docker-php-ext-configure gd --with-freetype --with-jpeg \
  && docker-php-ext-install -j$(nproc) gd \
  && docker-php-ext-install zip
  
# Clear cache
RUN apt-get clean && rm -rf /var/lib/apt/lists/*

# Set the working directory
WORKDIR /var/www/app
# RUN mkdir /var/www/app/bootstrap/cache

# Set permissions
# RUN chown www-data:www-data /var/www/app/bootstrap/cache

# install composer
COPY --from=composer:2.6.5 /usr/bin/composer /usr/local/bin/composer

# copy composer.json to workdir & install dependencies
COPY composer.json ./
RUN composer install

RUN useradd -u $uid -ms /bin/bash -g www-data $user

COPY . /var/www/app

COPY --chown=$user:www-data . /var/www

USER $user

# RUN chown -R www-data:www-data /var/www/app/storage
# RUN chmod -R 775 /var/www/app/storage
# RUN chown www-data:www-data /var/www/app/public

# Set the default command to run php-fpm
CMD ["php-fpm"]