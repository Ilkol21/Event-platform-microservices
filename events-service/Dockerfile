# Dockerfile для Laravel Events Service

# Використовуємо образ PHP з Apache та необхідними розширеннями
FROM php:8.2-apache

# Встановлюємо системні залежності та PHP розширення
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    libpq-dev \
    librabbitmq-dev \
    && rm -rf /var/lib/apt/lists/*

# <<-- ТЕПЕР ВСТАНОВЛЮЄМО ВСІ НЕОБХІДНІ PHP РОЗШИРЕННЯ
RUN pecl install amqp \
    && docker-php-ext-enable amqp \
    && docker-php-ext-install pdo_pgsql mbstring exif pcntl bcmath gd sockets
# >>-- ВСІ РОЗШИРЕННЯ ТЕПЕР ТУТ

# Встановлюємо Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Встановлюємо робочу директорію
WORKDIR /var/www/html

# Копіюємо файли Laravel проєкту
COPY . .

# Встановлюємо залежності Composer
RUN composer install --no-interaction --ignore-platform-reqs

# Налаштовуємо права доступу для Laravel
RUN chown -R www-data:www-data /var/www/html/storage \
    && chown -R www-data:www-data /var/www/html/bootstrap/cache \
    && chmod -R 775 /var/www/html/storage \
    && chmod -R 775 /var/www/html/bootstrap/cache

# Налаштовуємо Apache для Laravel
COPY docker/000-default.conf /etc/apache2/sites-available/000-default.conf
RUN a2enmod rewrite

EXPOSE 80

CMD ["apache2-foreground"]
