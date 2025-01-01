#!/bin/bash

set -x 

mkdir -p ../css
sass styles.scss ../css/styles.css --no-source-map
sass services.scss ../css/services.css --no-source-map
